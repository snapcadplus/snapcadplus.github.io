(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bc="170",Jn={ROTATE:0,DOLLY:1,PAN:2},Mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},np=0,fh=1,ip=2,fd=1,pd=2,$n=3,Ei=0,Ye=1,un=2,Le=0,Es=1,ph=2,mh=3,gh=4,md=5,Mn=100,sp=101,rp=102,op=103,ap=104,cr=200,lp=201,cp=202,hp=203,_l=204,xl=205,yl=206,up=207,Ml=208,dp=209,fp=210,pp=211,mp=212,gp=213,vp=214,bl=0,Sl=1,wl=2,Ns=3,El=4,Tl=5,Al=6,Cl=7,gd=0,_p=1,xp=2,bi=0,vd=1,_d=2,xd=3,Sc=4,yp=5,yd=6,Md=7,bd=300,Os=301,Fs=302,Rl=303,Pl=304,na=306,Xi=1e3,Hi=1001,Dl=1002,Ze=1003,Mp=1004,Ur=1005,Un=1006,ma=1007,Wi=1008,Fn=1009,Sd=1010,wd=1011,wr=1012,wc=1013,$i=1014,Zn=1015,Ti=1016,Ec=1017,Tc=1018,qi=1020,Ed=35902,Td=1021,Ad=1022,dn=1023,Cd=1024,Rd=1025,Ts=1026,ji=1027,Pd=1028,Ac=1029,Dd=1030,Cc=1031,Rc=1033,Ro=33776,Po=33777,Do=33778,Lo=33779,Ll=35840,Il=35841,Ul=35842,Nl=35843,Ol=36196,Fl=37492,kl=37496,Bl=37808,zl=37809,Vl=37810,Gl=37811,Hl=37812,Wl=37813,Xl=37814,$l=37815,ql=37816,jl=37817,Yl=37818,Zl=37819,Ql=37820,Kl=37821,Io=36492,Jl=36494,tc=36495,Ld=36283,ec=36284,nc=36285,ic=36286,bp=3200,Sp=3201,Pc=0,wp=1,xi="",Re="srgb",Gs="srgb-linear",ia="linear",se="srgb",Ji=7680,vh=519,Ep=512,Tp=513,Ap=514,Id=515,Cp=516,Rp=517,Pp=518,Dp=519,sc=35044,_h="300 es",Qn=2e3,Ho=2001;class Zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xh=1234567;const As=Math.PI/180,Er=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Dc(i,t){return(i%t+t)%t}function Lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ip(i,t,e){return i!==t?(e-i)/(t-i):0}function vr(i,t,e){return(1-e)*i+e*t}function Up(i,t,e,n){return vr(i,t,1-Math.exp(-e*n))}function Np(i,t=1){return t-Math.abs(Dc(i,t*2)-t)}function Op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bp(i,t){return i+Math.random()*(t-i)}function zp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(xh=i);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gp(i){return i*As}function Hp(i){return i*Er}function Wp(i){return(i&i-1)===0&&i!==0}function Xp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $p(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Si={DEG2RAD:As,RAD2DEG:Er,generateUUID:ti,clamp:Pe,euclideanModulo:Dc,mapLinear:Lp,inverseLerp:Ip,lerp:vr,damp:Up,pingpong:Np,smoothstep:Op,smootherstep:Fp,randInt:kp,randFloat:Bp,randFloatSpread:zp,seededRandom:Vp,degToRad:Gp,radToDeg:Hp,isPowerOfTwo:Wp,ceilPowerOfTwo:Xp,floorPowerOfTwo:$p,setQuaternionFromProperEuler:qp,normalize:re,denormalize:bn};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,s,r,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],y=s[1],x=s[4],_=s[7],C=s[2],T=s[5],A=s[8];return r[0]=o*v+a*y+l*C,r[3]=o*p+a*x+l*T,r[6]=o*m+a*_+l*A,r[1]=c*v+u*y+h*C,r[4]=c*p+u*x+h*T,r[7]=c*m+u*_+h*A,r[2]=d*v+f*y+g*C,r[5]=d*p+f*x+g*T,r[8]=d*m+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ga.makeScale(t,e)),this}rotate(t){return this.premultiply(ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ga=new kt;function Ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){const i=Wo("canvas");return i.style.display="block",i}const yh={};function hr(i){i in yh||(yh[i]=!0,console.warn(i))}function Yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qt={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?ia:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Mh=[.64,.33,.3,.6,.15,.06],bh=[.2126,.7152,.0722],Sh=[.3127,.329],wh=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Gs]:{primaries:Mh,whitePoint:Sh,transfer:ia,toXYZ:wh,fromXYZ:Eh,luminanceCoefficients:bh,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:Mh,whitePoint:Sh,transfer:se,toXYZ:wh,fromXYZ:Eh,luminanceCoefficients:bh,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});let ts;class Kp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=Wo("canvas")),ts.width=t.width,ts.height=t.height;const n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jp=0;class Nd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(va(s[o].image)):r.push(va(s[o]))}else r=va(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tm=0;class We extends Zi{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Hi,s=Hi,r=Un,o=Wi,a=dn,l=Fn,c=We.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ti(),this.name="",this.source=new Nd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=bd;We.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(f+1)/2,C=(m+1)/2,T=(u+d)/4,A=(h+v)/4,P=(g+p)/4;return x>_&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=A/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class em extends Zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends em{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Od extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nm extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ee{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let p=1-a;const m=l*d+c*f+u*g+h*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const C=Math.sqrt(x),T=Math.atan2(C,m*y);p=Math.sin(p*T)/C,a=Math.sin(a*T)/C}const _=a*y;if(l=l*p+d*_,c=c*p+f*_,u=u*p+g*_,h=h*p+v*_,p===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-a*f,t[e+2]=c*g+u*f+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Th.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _a=new E,Th=new Ee;class Tn{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Or.subVectors(this.max,Ys),es.subVectors(t.a,Ys),ns.subVectors(t.b,Ys),is.subVectors(t.c,Ys),li.subVectors(ns,es),ci.subVectors(is,ns),Di.subVectors(es,is);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Di.z,Di.y,li.z,0,-li.x,ci.z,0,-ci.x,Di.z,0,-Di.x,-li.y,li.x,0,-ci.y,ci.x,0,-Di.y,Di.x,0];return!xa(e,es,ns,is,Or)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,es,ns,is,Or))?!1:(Fr.crossVectors(li,ci),e=[Fr.x,Fr.y,Fr.z],xa(e,es,ns,is,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vn=[new E,new E,new E,new E,new E,new E,new E,new E],_n=new E,Nr=new Tn,es=new E,ns=new E,is=new E,li=new E,ci=new E,Di=new E,Ys=new E,Or=new E,Fr=new E,Li=new E;function xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);const a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const im=new Tn,Zs=new E,ya=new E;class Hs{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):im.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);const e=Zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(ya)),this.expandByPoint(Zs.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new E,Ma=new E,kr=new E,hi=new E,ba=new E,Br=new E,Sa=new E;class sa{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ma.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Ma);const r=t.distanceTo(e)*.5,o=-this.direction.dot(kr),a=hi.dot(this.direction),l=-hi.dot(kr),c=hi.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ma).addScaledVector(kr,d),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),Br.subVectors(n,t),Sa.crossVectors(ba,Br);let o=this.direction.dot(Sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);const l=a*this.direction.dot(Br.crossVectors(hi,Br));if(l<0)return null;const c=a*this.direction.dot(ba.cross(hi));if(c<0||l+c>o)return null;const u=-a*hi.dot(Sa);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,p){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,p)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,n){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ui.crossVectors(n,nn),ui.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ui.crossVectors(n,nn)),ui.normalize(),zr.crossVectors(nn,ui),s[0]=ui.x,s[4]=zr.x,s[8]=nn.x,s[1]=ui.y,s[5]=zr.y,s[9]=nn.y,s[2]=ui.z,s[6]=zr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],x=n[7],_=n[11],C=n[15],T=s[0],A=s[4],P=s[8],b=s[12],M=s[1],D=s[5],k=s[9],V=s[13],F=s[2],B=s[6],H=s[10],W=s[14],z=s[3],Y=s[7],at=s[11],ut=s[15];return r[0]=o*T+a*M+l*F+c*z,r[4]=o*A+a*D+l*B+c*Y,r[8]=o*P+a*k+l*H+c*at,r[12]=o*b+a*V+l*W+c*ut,r[1]=u*T+h*M+d*F+f*z,r[5]=u*A+h*D+d*B+f*Y,r[9]=u*P+h*k+d*H+f*at,r[13]=u*b+h*V+d*W+f*ut,r[2]=g*T+v*M+p*F+m*z,r[6]=g*A+v*D+p*B+m*Y,r[10]=g*P+v*k+p*H+m*at,r[14]=g*b+v*V+p*W+m*ut,r[3]=y*T+x*M+_*F+C*z,r[7]=y*A+x*D+_*B+C*Y,r[11]=y*P+x*k+_*H+C*at,r[15]=y*b+x*V+_*W+C*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+p*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=h*p*c-v*d*c+v*l*f-a*p*f-h*l*m+a*d*m,x=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,_=u*v*c-g*h*c+g*a*f-o*v*f-u*a*m+o*h*m,C=g*h*l-u*v*l-g*a*d+o*v*d+u*a*p-o*h*p,T=e*y+n*x+s*_+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(v*d*r-h*p*r-v*s*f+n*p*f+h*s*m-n*d*m)*A,t[2]=(a*p*r-v*l*r+v*s*c-n*p*c-a*s*m+n*l*m)*A,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*A,t[4]=x*A,t[5]=(u*p*r-g*d*r+g*s*f-e*p*f-u*s*m+e*d*m)*A,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*A,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=_*A,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*m-e*h*m)*A,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*m+e*a*m)*A,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*A,t[12]=C*A,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*p+e*h*p)*A,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*p-e*a*p)*A,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,v=o*u,p=o*h,m=a*h,y=l*c,x=l*u,_=l*h,C=n.x,T=n.y,A=n.z;return s[0]=(1-(v+m))*C,s[1]=(f+_)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+x)*A,s[9]=(p-y)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const c=1/r,u=1/o,h=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Qn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u;let g,v;if(a===Qn)g=(o+r)*h,v=-2*h;else if(a===Ho)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ss=new E,xn=new At,sm=new E(0,0,0),rm=new E(1,1,1),ui=new E,zr=new E,nn=new E,Ah=new At,Ch=new Ee;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let om=0;const Rh=new E,rs=new Ee,Hn=new At,Vr=new E,Qs=new E,am=new E,lm=new Ee,Ph=new E(1,0,0),Dh=new E(0,1,0),Lh=new E(0,0,1),Ih={type:"added"},cm={type:"removed"},os={type:"childadded",child:null},wa={type:"childremoved",child:null};class _e extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new E,e=new En,n=new Ee,s=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new kt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Ph,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ph,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Qs,Vr,this.up):Hn.lookAt(Vr,Qs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Hn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new E(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new E,Wn=new E,Ea=new E,Xn=new E,as=new E,ls=new E,Uh=new E,Ta=new E,Aa=new E,Ca=new E,Ra=new ae,Pa=new ae,Da=new ae;class on{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Wn.subVectors(n,e),Ea.subVectors(t,e);const o=yn.dot(yn),a=yn.dot(Wn),l=yn.dot(Ea),c=Wn.dot(Wn),u=Wn.dot(Ea),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ra.setScalar(0),Pa.setScalar(0),Da.setScalar(0),Ra.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ra,r.x),o.addScaledVector(Pa,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Wn.subVectors(t,e),yn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),yn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;as.subVectors(s,n),ls.subVectors(r,n),Ta.subVectors(t,n);const l=as.dot(Ta),c=ls.dot(Ta);if(l<=0&&c<=0)return e.copy(n);Aa.subVectors(t,s);const u=as.dot(Aa),h=ls.dot(Aa);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(as,o);Ca.subVectors(t,r);const f=as.dot(Ca),g=ls.dot(Ca);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ls,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Uh.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Uh,a);const m=1/(p+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Dc(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=La(o,r,t+1/3),this.g=La(o,r,t),this.b=La(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=Fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Qt.fromWorkingColorSpace(ke.copy(this),t),Math.round(Pe(ke.r*255,0,255))*65536+Math.round(Pe(ke.g*255,0,255))*256+Math.round(Pe(ke.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,s=ke.g,r=ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Re){Qt.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,s=ke.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Gr);const n=vr(di.h,Gr.h,e),s=vr(di.s,Gr.s,e),r=vr(di.l,Gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Vt;Vt.NAMES=Fd;let hm=0;class Ci extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=ti(),this.name="",this.blending=Es,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=xl,this.blendEquation=Mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==Mn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ri extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new E,Hr=new lt;class pn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}}class kd extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bd extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let um=0;const ln=new At,Ia=new _e,cs=new E,sn=new Tn,Ks=new Tn,Ce=new E;class ge extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Bd:kd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(sn.min,Ks.min),sn.expandByPoint(Ce),Ce.addVectors(sn.max,Ks.max),sn.expandByPoint(Ce)):(sn.expandByPoint(Ks.min),sn.expandByPoint(Ks.max))}sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ce.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(t,c),Ce.add(cs)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new E,l[P]=new E;const c=new E,u=new E,h=new E,d=new lt,f=new lt,g=new lt,v=new E,p=new E;function m(P,b,M){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(D),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),a[P].add(v),a[b].add(v),a[M].add(v),l[P].add(p),l[b].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,b=y.length;P<b;++P){const M=y[P],D=M.start,k=M.count;for(let V=D,F=D+k;V<F;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const x=new E,_=new E,C=new E,T=new E;function A(P){C.fromBufferAttribute(s,P),T.copy(C);const b=a[P];x.copy(b),x.sub(C.multiplyScalar(C.dot(b))).normalize(),_.crossVectors(T,b);const D=_.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,b=y.length;P<b;++P){const M=y[P],D=M.start,k=M.count;for(let V=D,F=D+k;V<F;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,u=new E,h=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new pn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nh=new At,Ii=new sa,Wr=new Hs,Oh=new E,Xr=new E,$r=new E,qr=new E,Ua=new E,jr=new E,Fh=new E,Yr=new E;class rt extends _e{constructor(t=new ge,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Ua.fromBufferAttribute(h,t),o?jr.addScaledVector(Ua,u):jr.addScaledVector(Ua.sub(e),u))}e.add(jr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Wr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Wr,Oh)===null||Ii.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,C=x;_<C;_+=3){const T=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);s=Zr(this,m,t,n,c,u,h,T,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=a.getX(p),x=a.getX(p+1),_=a.getX(p+2);s=Zr(this,o,t,n,c,u,h,y,x,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,C=x;_<C;_+=3){const T=_,A=_+1,P=_+2;s=Zr(this,m,t,n,c,u,h,T,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=p,x=p+1,_=p+2;s=Zr(this,o,t,n,c,u,h,y,x,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function dm(i,t,e,n,s,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Xr),i.getVertexPosition(l,$r),i.getVertexPosition(c,qr);const u=dm(i,t,e,n,Xr,$r,qr,Fh);if(u){const h=new E;on.getBarycoord(Fh,Xr,$r,qr,h),s&&(u.uv=on.getInterpolatedAttribute(s,a,l,c,h,new lt)),r&&(u.uv1=on.getInterpolatedAttribute(r,a,l,c,h,new lt)),o&&(u.normal=on.getInterpolatedAttribute(o,a,l,c,h,new E),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new E,materialIndex:0};on.getNormal(Xr,$r,qr,d.normal),u.face=d,u.barycoord=h}return u}class pe extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(h,2));function g(v,p,m,y,x,_,C,T,A,P,b){const M=_/A,D=C/P,k=_/2,V=C/2,F=T/2,B=A+1,H=P+1;let W=0,z=0;const Y=new E;for(let at=0;at<H;at++){const ut=at*D-V;for(let Dt=0;Dt<B;Dt++){const Gt=Dt*M-k;Y[v]=Gt*y,Y[p]=ut*x,Y[m]=F,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(Dt/A),h.push(1-at/P),W+=1}}for(let at=0;at<P;at++)for(let ut=0;ut<A;ut++){const Dt=d+ut+B*at,Gt=d+ut+B*(at+1),q=d+(ut+1)+B*(at+1),nt=d+(ut+1)+B*at;l.push(Dt,Gt,nt),l.push(Gt,q,nt),z+=6}a.addGroup(f,z,b),f+=z,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=ks(i[e]);for(const s in n)t[s]=n[s]}return t}function fm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const yi={clone:ks,merge:$e};var pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vd extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new E,kh=new lt,Bh=new lt;class qe extends Vd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Bh),e.subVectors(Bh,kh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const hs=-90,us=1;class gm extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(hs,us,t,e);s.layers=this.layers,this.add(s);const r=new qe(hs,us,t,e);r.layers=this.layers,this.add(r);const o=new qe(hs,us,t,e);o.layers=this.layers,this.add(o);const a=new qe(hs,us,t,e);a.layers=this.layers,this.add(a);const l=new qe(hs,us,t,e);l.layers=this.layers,this.add(l);const c=new qe(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gd extends We{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vm extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Le});r.uniforms.tEquirect.value=e;const o=new rt(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Un),new gm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Na=new E,_m=new E,xm=new kt;class Dn{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Na.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xm.getNormalMatrix(t),s=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Hs,Qr=new E;class Ic{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],y=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,p-f,_-m).normalize(),n[1].setComponents(l+r,d+c,p+f,_+m).normalize(),n[2].setComponents(l+o,d+u,p+g,_+y).normalize(),n[3].setComponents(l-o,d-u,p-g,_-y).normalize(),n[4].setComponents(l-a,d-h,p-v,_-x).normalize(),e===Qn)n[5].setComponents(l+a,d+h,p+v,_+x).normalize();else if(e===Ho)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ym(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Ws extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const y=m*d-o;for(let x=0;x<c;x++){const _=x*h-r;g.push(_,-y,0),v.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const x=y+c*m,_=y+c*(m+1),C=y+1+c*(m+1),T=y+1+c*m;f.push(x,_,T),f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.widthSegments,t.heightSegments)}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Nm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,x0=`struct PhysicalMaterial {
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
}`,y0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,qg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Mm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:wm,alphatest_fragment:Em,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:Cm,batching_pars_vertex:Rm,batching_vertex:Pm,begin_vertex:Dm,beginnormal_vertex:Lm,bsdfs:Im,iridescence_fragment:Um,bumpmap_pars_fragment:Nm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Bm,color_fragment:zm,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Hm,common:Wm,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:$m,displacementmap_pars_vertex:qm,displacementmap_vertex:jm,emissivemap_fragment:Ym,emissivemap_pars_fragment:Zm,colorspace_fragment:Qm,colorspace_pars_fragment:Km,envmap_fragment:Jm,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:o0,fog_pars_fragment:a0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:d0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:v0,lights_physical_fragment:_0,lights_physical_pars_fragment:x0,lights_fragment_begin:y0,lights_fragment_maps:M0,lights_fragment_end:b0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:T0,map_fragment:A0,map_pars_fragment:C0,map_particle_fragment:R0,map_particle_pars_fragment:P0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:L0,morphinstance_vertex:I0,morphcolor_vertex:U0,morphnormal_vertex:N0,morphtarget_pars_vertex:O0,morphtarget_vertex:F0,normal_fragment_begin:k0,normal_fragment_maps:B0,normal_pars_fragment:z0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:q0,opaque_fragment:j0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:Q0,dithering_fragment:K0,dithering_pars_fragment:J0,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:dg,tonemapping_pars_fragment:fg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:vg,uv_vertex:_g,worldpos_vertex:xg,background_vert:yg,background_frag:Mg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:wg,cube_frag:Eg,depth_vert:Tg,depth_frag:Ag,distanceRGBA_vert:Cg,distanceRGBA_frag:Rg,equirect_vert:Pg,equirect_frag:Dg,linedashed_vert:Lg,linedashed_frag:Ig,meshbasic_vert:Ug,meshbasic_frag:Ng,meshlambert_vert:Og,meshlambert_frag:Fg,meshmatcap_vert:kg,meshmatcap_frag:Bg,meshnormal_vert:zg,meshnormal_frag:Vg,meshphong_vert:Gg,meshphong_frag:Hg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:$g,meshtoon_frag:qg,points_vert:jg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Qg,sprite_vert:Kg,sprite_frag:Jg},dt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Ln={basic:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:$e([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:$e([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:$e([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:$e([dt.points,dt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:$e([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:$e([dt.common,dt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:$e([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:$e([dt.sprite,dt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:$e([dt.common,dt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:$e([dt.lights,dt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Ln.physical={uniforms:$e([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Kr={r:0,b:0,g:0},Ni=new En,tv=new At;function ev(i,t,e,n,s,r,o){const a=new Vt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=g(y);_===null?m(a,l):_&&_.isColor&&(m(_,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===na)?(u===void 0&&(u=new rt(new pe(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:ks(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ni.copy(x.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(Ni)),u.material.toneMapped=Qt.getTransfer(_.colorSpace)!==se,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new rt(new Ws(2,2),new He({name:"BackgroundMaterial",uniforms:ks(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(_.colorSpace)!==se,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Kr,zd(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:v,addToRenderList:p}}function nv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,D,k,V,F){let B=!1;const H=h(V,k,D);r!==H&&(r=H,c(r.object)),B=f(M,V,k,F),B&&g(M,V,k,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(M,D,k,V),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,D,k){const V=k.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let B=F[D.id];B===void 0&&(B={},F[D.id]=B);let H=B[V];return H===void 0&&(H=d(l()),B[V]=H),H}function d(M){const D=[],k=[],V=[];for(let F=0;F<e;F++)D[F]=0,k[F]=0,V[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:V,object:M,attributes:{},index:null}}function f(M,D,k,V){const F=r.attributes,B=D.attributes;let H=0;const W=k.getAttributes();for(const z in W)if(W[z].location>=0){const at=F[z];let ut=B[z];if(ut===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),at===void 0||at.attribute!==ut||ut&&at.data!==ut.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function g(M,D,k,V){const F={},B=D.attributes;let H=0;const W=k.getAttributes();for(const z in W)if(W[z].location>=0){let at=B[z];at===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const ut={};ut.attribute=at,at&&at.data&&(ut.data=at.data),F[z]=ut,H++}r.attributes=F,r.attributesNum=H,r.index=V}function v(){const M=r.newAttributes;for(let D=0,k=M.length;D<k;D++)M[D]=0}function p(M){m(M,0)}function m(M,D){const k=r.newAttributes,V=r.enabledAttributes,F=r.attributeDivisors;k[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),F[M]!==D&&(i.vertexAttribDivisor(M,D),F[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let k=0,V=D.length;k<V;k++)D[k]!==M[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function x(M,D,k,V,F,B,H){H===!0?i.vertexAttribIPointer(M,D,k,F,B):i.vertexAttribPointer(M,D,k,V,F,B)}function _(M,D,k,V){v();const F=V.attributes,B=k.getAttributes(),H=D.defaultAttributeValues;for(const W in B){const z=B[W];if(z.location>=0){let Y=F[W];if(Y===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){const at=Y.normalized,ut=Y.itemSize,Dt=t.get(Y);if(Dt===void 0)continue;const Gt=Dt.buffer,q=Dt.type,nt=Dt.bytesPerElement,it=q===i.INT||q===i.UNSIGNED_INT||Y.gpuType===wc;if(Y.isInterleavedBufferAttribute){const et=Y.data,vt=et.stride,Mt=Y.offset;if(et.isInstancedInterleavedBuffer){for(let Lt=0;Lt<z.locationSize;Lt++)m(z.location+Lt,et.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)p(z.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let Lt=0;Lt<z.locationSize;Lt++)x(z.location+Lt,ut/z.locationSize,q,at,vt*nt,(Mt+ut/z.locationSize*Lt)*nt,it)}else{if(Y.isInstancedBufferAttribute){for(let et=0;et<z.locationSize;et++)m(z.location+et,Y.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let et=0;et<z.locationSize;et++)p(z.location+et);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let et=0;et<z.locationSize;et++)x(z.location+et,ut/z.locationSize,q,at,ut*nt,ut/z.locationSize*et*nt,it)}}else if(H!==void 0){const at=H[W];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(z.location,at);break;case 3:i.vertexAttrib3fv(z.location,at);break;case 4:i.vertexAttrib4fv(z.location,at);break;default:i.vertexAttrib1fv(z.location,at)}}}}y()}function C(){P();for(const M in n){const D=n[M];for(const k in D){const V=D[k];for(const F in V)u(V[F].object),delete V[F];delete D[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const k in D){const V=D[k];for(const F in V)u(V[F].object),delete V[F];delete D[k]}delete n[M.id]}function A(M){for(const D in n){const k=n[D];if(k[M.id]===void 0)continue;const V=k[M.id];for(const F in V)u(V[F].object),delete V[F];delete k[M.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function iv(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function rv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Dn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const y=r?0:n,x=y*4;let _=m.clippingState||null;l.value=_,_=u(g,d,x,f);for(let C=0;C!==x;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function ov(i){let t=new WeakMap;function e(o,a){return a===Rl?o.mapping=Os:a===Pl&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Rl||a===Pl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vm(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Uc extends Vd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ys=4,zh=[.125,.215,.35,.446,.526,.582],Vi=20,Oa=new Uc,Vh=new Vt;let Fa=null,ka=0,Ba=0,za=!1;const ki=(1+Math.sqrt(5))/2,ds=1/ki,Gh=[new E(-ki,ds,0),new E(ki,ds,0),new E(-ds,0,ki),new E(ds,0,ki),new E(0,ki,-ds),new E(0,ki,ds),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Fa=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fa,ka,Ba),this._renderer.xr.enabled=za,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fa=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Ti,format:dn,colorSpace:Gs,depthBuffer:!1},s=Hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=av(r)),this._blurMaterial=lv(r,t,e)}return s}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s){const a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Vh),u.toneMapping=bi,u.autoClear=!1;const f=new Ri({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new rt(new pe,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(Vh),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;Jr(s,y*x,m>2?x:0,x,x),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Os||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gh[(s-r-1)%Gh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new rt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):Vi;p>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vi}`);const m=[];let y=0;for(let A=0;A<Vi;++A){const P=A/v,b=Math.exp(-P*P/2);m.push(b),A===0?y+=b:A<p&&(y+=2*b)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const _=this._sizeLods[s],C=3*_*(s>x-ys?s-x+ys:0),T=4*(this._cubeSize-_);Jr(e,C,T,3*_,2*_),l.setRenderTarget(e),l.render(h,Oa)}}function av(i){const t=[],e=[],n=[];let s=i;const r=i-ys+1+zh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ys?l=zh[o-i+ys-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*f),x=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,P=T>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(b,v*g*T),x.set(d,p*g*T);const M=[T,T,T,T,T,T];_.set(M,m*g*T)}const C=new ge;C.setAttribute("position",new pn(y,v)),C.setAttribute("uv",new pn(x,p)),C.setAttribute("faceIndex",new pn(_,m)),t.push(C),s>ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hh(i,t,e){const n=new kn(i,t,e);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lv(i,t,e){const n=new Float32Array(Vi),s=new E(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Le,depthTest:!1,depthWrite:!1})}function Wh(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Le,depthTest:!1,depthWrite:!1})}function Xh(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Le,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function cv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Rl||l===Pl,u=l===Os||l===Fs;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new rc(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new rc(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function uv(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const C=y[x+0],T=y[x+1],A=y[x+2];d.push(C,T,T,A,A,C)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const C=x+0,T=x+1,A=x+2;d.push(C,T,T,A,A,C)}}else return;const p=new(Ud(d)?Bd:kd)(d,1);p.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,p)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function dv(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*v[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function fv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,t,e){const n=new WeakMap,s=new ae;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let C=a.attributes.position.count*_,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*T*4*h),P=new Od(A,C,T,h);P.type=Zn,P.needsUpdate=!0;const b=_*4;for(let D=0;D<h;D++){const k=m[D],V=y[D],F=x[D],B=C*T*4*D;for(let H=0;H<k.count;H++){const W=H*b;g===!0&&(s.fromBufferAttribute(k,H),A[B+W+0]=s.x,A[B+W+1]=s.y,A[B+W+2]=s.z,A[B+W+3]=0),v===!0&&(s.fromBufferAttribute(V,H),A[B+W+4]=s.x,A[B+W+5]=s.y,A[B+W+6]=s.z,A[B+W+7]=0),p===!0&&(s.fromBufferAttribute(F,H),A[B+W+8]=s.x,A[B+W+9]=s.y,A[B+W+10]=s.z,A[B+W+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new lt(C,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Oc extends We{constructor(t,e,n,s,r,o,a,l,c,u=Ts){if(u!==Ts&&u!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ts&&(n=$i),n===void 0&&u===ji&&(n=qi),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wd=new We,$h=new Oc(1,1),Xd=new Od,$d=new nm,qd=new Gd,qh=[],jh=[],Yh=new Float32Array(16),Zh=new Float32Array(9),Qh=new Float32Array(4);function Xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=jh[t];e===void 0&&(e=new Int32Array(t),jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function _v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function yv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Ae(e,n)}}function Mv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),Ae(e,n)}}function bv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Yh.set(n),i.uniformMatrix4fv(this.addr,!1,Yh),Ae(e,n)}}function Sv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Av(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Dv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($h.compareFunction=Id,r=$h):r=Wd,e.setTexture2D(t||r,s)}function Lv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$d,s)}function Iv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qd,s)}function Uv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xd,s)}function Nv(i){switch(i){case 5126:return gv;case 35664:return vv;case 35665:return _v;case 35666:return xv;case 35674:return yv;case 35675:return Mv;case 35676:return bv;case 5124:case 35670:return Sv;case 35667:case 35671:return wv;case 35668:case 35672:return Ev;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Cv;case 36295:return Rv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Ov(i,t){i.uniform1fv(this.addr,t)}function Fv(i,t){const e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function kv(i,t){const e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Bv(i,t){const e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function zv(i,t){const e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vv(i,t){const e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gv(i,t){const e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hv(i,t){i.uniform1iv(this.addr,t)}function Wv(i,t){i.uniform2iv(this.addr,t)}function Xv(i,t){i.uniform3iv(this.addr,t)}function $v(i,t){i.uniform4iv(this.addr,t)}function qv(i,t){i.uniform1uiv(this.addr,t)}function jv(i,t){i.uniform2uiv(this.addr,t)}function Yv(i,t){i.uniform3uiv(this.addr,t)}function Zv(i,t){i.uniform4uiv(this.addr,t)}function Qv(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wd,r[o])}function Kv(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$d,r[o])}function Jv(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qd,r[o])}function t_(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xd,r[o])}function e_(i){switch(i){case 5126:return Ov;case 35664:return Fv;case 35665:return kv;case 35666:return Bv;case 35674:return zv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Hv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return $v;case 5125:return qv;case 36294:return jv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return t_}}class n_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nv(e.type)}}class i_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e_(e.type)}}class s_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function Kh(i,t){i.seq.push(t),i.map[t.id]=t}function r_(i,t,e){const n=i.name,s=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),o=Va.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kh(e,c===void 0?new n_(a,i,t):new i_(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new s_(a),Kh(e,h)),e=h}}}class Uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);r_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Jh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const o_=37297;let a_=0;function l_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const tu=new kt;function c_(i){Qt._getMatrix(tu,Qt.workingColorSpace,i);const t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+l_(i.getShaderSource(t),o)}else return s}function h_(i,t){const e=c_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u_(i,t){let e;switch(t){case vd:e="Linear";break;case _d:e="Reinhard";break;case xd:e="Cineon";break;case Sc:e="ACESFilmic";break;case yd:e="AgX";break;case Md:e="Neutral";break;case yp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const to=new E;function d_(){Qt.getLuminanceCoefficients(to);const i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function p_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function nu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(g_,__)}const v_=new Map;function __(i,t){let e=Ht[t];if(e===void 0){const n=v_.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(i){return i.replace(x_,y_)}function y_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function b_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Fs:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fs:t="ENVMAP_MODE_REFRACTION";break}return t}function w_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:t="ENVMAP_BLENDING_MULTIPLY";break;case _p:t="ENVMAP_BLENDING_MIX";break;case xp:t="ENVMAP_BLENDING_ADD";break}return t}function E_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=M_(e),c=b_(e),u=S_(e),h=w_(e),d=E_(e),f=f_(e),g=p_(r),v=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(p=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==bi?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),d_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=oc(o),o=nu(o,e),o=iu(o,e),a=oc(a),a=nu(a,e),a=iu(a,e),o=su(o),a=su(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+p+o,_=y+m+a,C=Jh(s,s.VERTEX_SHADER,x),T=Jh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(D){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),V=s.getShaderInfoLog(C).trim(),F=s.getShaderInfoLog(T).trim();let B=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,T);else{const W=eu(s,C,"vertex"),z=eu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+W+`
`+z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(V===""||F==="")&&(H=!1);H&&(D.diagnostics={runnable:B,programLog:k,vertexShader:{log:V,prefix:p},fragmentShader:{log:F,prefix:m}})}s.deleteShader(C),s.deleteShader(T),P=new Uo(s,v),b=m_(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,o_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let A_=0;class C_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new R_(t),e.set(t,n)),n}}class R_{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}}function P_(i,t,e,n,s,r,o){const a=new Lc,l=new C_,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,D,k,V){const F=k.fog,B=V.geometry,H=b.isMeshStandardMaterial?k.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),z=W&&W.mapping===na?W.image.height:null,Y=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ut=at!==void 0?at.length:0;let Dt=0;B.morphAttributes.position!==void 0&&(Dt=1),B.morphAttributes.normal!==void 0&&(Dt=2),B.morphAttributes.color!==void 0&&(Dt=3);let Gt,q,nt,it;if(Y){const ie=Ln[Y];Gt=ie.vertexShader,q=ie.fragmentShader}else Gt=b.vertexShader,q=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),it=l.getFragmentShaderID(b);const et=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Mt=V.isInstancedMesh===!0,Lt=V.isBatchedMesh===!0,ce=!!b.map,jt=!!b.matcap,ue=!!W,U=!!b.aoMap,Ne=!!b.lightMap,Xt=!!b.bumpMap,$t=!!b.normalMap,Pt=!!b.displacementMap,ne=!!b.emissiveMap,Rt=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,G=b.clearcoat>0,K=b.dispersion>0,tt=b.iridescence>0,Q=b.sheen>0,bt=b.transmission>0,ht=S&&!!b.anisotropyMap,pt=G&&!!b.clearcoatMap,Wt=G&&!!b.clearcoatNormalMap,st=G&&!!b.clearcoatRoughnessMap,xt=tt&&!!b.iridescenceMap,It=tt&&!!b.iridescenceThicknessMap,Ut=Q&&!!b.sheenColorMap,yt=Q&&!!b.sheenRoughnessMap,Yt=!!b.specularMap,Ot=!!b.specularColorMap,Kt=!!b.specularIntensityMap,I=bt&&!!b.transmissionMap,ct=bt&&!!b.thicknessMap,Z=!!b.gradientMap,J=!!b.alphaMap,_t=b.alphaTest>0,mt=!!b.alphaHash,Bt=!!b.extensions;let xe=bi;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Oe={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:Gt,fragmentShader:q,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:it,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&V._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&V.instanceColor!==null,instancingMorph:Mt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Gs,alphaToCoverage:!!b.alphaToCoverage,map:ce,matcap:jt,envMap:ue,envMapMode:ue&&W.mapping,envMapCubeUVHeight:z,aoMap:U,lightMap:Ne,bumpMap:Xt,normalMap:$t,displacementMap:d&&Pt,emissiveMap:ne,normalMapObjectSpace:$t&&b.normalMapType===wp,normalMapTangentSpace:$t&&b.normalMapType===Pc,metalnessMap:Rt,roughnessMap:R,anisotropy:S,anisotropyMap:ht,clearcoat:G,clearcoatMap:pt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:st,dispersion:K,iridescence:tt,iridescenceMap:xt,iridescenceThicknessMap:It,sheen:Q,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Yt,specularColorMap:Ot,specularIntensityMap:Kt,transmission:bt,transmissionMap:I,thicknessMap:ct,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:_t,alphaHash:mt,combine:b.combine,mapUv:ce&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:Ne&&v(b.lightMap.channel),bumpMapUv:Xt&&v(b.bumpMap.channel),normalMapUv:$t&&v(b.normalMap.channel),displacementMapUv:Pt&&v(b.displacementMap.channel),emissiveMapUv:ne&&v(b.emissiveMap.channel),metalnessMapUv:Rt&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:ht&&v(b.anisotropyMap.channel),clearcoatMapUv:pt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:It&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(b.sheenRoughnessMap.channel),specularMapUv:Yt&&v(b.specularMap.channel),specularColorMapUv:Ot&&v(b.specularColorMap.channel),specularIntensityMapUv:Kt&&v(b.specularIntensityMap.channel),transmissionMapUv:I&&v(b.transmissionMap.channel),thicknessMapUv:ct&&v(b.thicknessMap.channel),alphaMapUv:J&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&($t||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(ce||J),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&Qt.getTransfer(b.map.colorSpace)===se,decodeVideoTextureEmissive:ne&&b.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(b.emissiveMap.colorSpace)===se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===un,flipSided:b.side===Ye,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const M=g[b.type];let D;if(M){const k=Ln[M];D=yi.clone(k.uniforms)}else D=b.uniforms;return D}function C(b,M){let D;for(let k=0,V=u.length;k<V;k++){const F=u[k];if(F.cacheKey===M){D=F,++D.usedTimes;break}}return D===void 0&&(D=new T_(i,M,b,r),u.push(D)),D}function T(b){if(--b.usedTimes===0){const M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:P}}function D_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function au(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,d,f,g,v,p){const m=o(h,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(h,d,f,g,v,p){const m=o(h,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||L_),n.length>1&&n.sort(d||ou),s.length>1&&s.sort(d||ou)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function I_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new au,i.set(n,[o])):s>=r.length?(o=new au,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function U_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Vt};break;case"SpotLight":e={position:new E,direction:new E,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new E,halfWidth:new E,halfHeight:new E};break}return i[t.id]=e,e}}}function N_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let O_=0;function F_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k_(i){const t=new U_,e=N_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const s=new E,r=new At,o=new At;function a(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,x=0,_=0,C=0,T=0,A=0;c.sort(F_);for(let b=0,M=c.length;b<M;b++){const D=c[b],k=D.color,V=D.intensity,F=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=k.r*V,h+=k.g*V,d+=k.b*V;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],V);A++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,z=e.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=H,f++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(k).multiplyScalar(V),H.distance=F,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;const W=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,W.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=W.matrix,D.castShadow){const z=e.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=B,_++}v++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(k).multiplyScalar(V),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=H,p++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const W=D.shadow,z=e.get(D);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=H,g++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(V),H.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==C||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=C,P.numLightProbes=A,n.version=O_++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function lu(i){const t=new k_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function B_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new lu(i),t.set(s,[a])):r>=o.length?(a=new lu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class z_ extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class V_ extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const G_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function W_(i,t,e){let n=new Ic;const s=new lt,r=new lt,o=new ae,a=new z_({depthPacking:Sp}),l=new V_,c={},u=e.maxTextureSize,h={[Ei]:Ye,[Ye]:Ei,[un]:un},d=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:G_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new rt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fd;let m=this.type;this.render=function(T,A,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Le),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const V=m!==$n&&this.type===$n,F=m===$n&&this.type!==$n;for(let B=0,H=T.length;B<H;B++){const W=T[B],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Y=z.getFrameExtents();if(s.multiply(Y),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y)),z.map===null||V===!0||F===!0){const ut=this.type!==$n?{minFilter:Ze,magFilter:Ze}:{};z.map!==null&&z.map.dispose(),z.map=new kn(s.x,s.y,ut),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const at=z.getViewportCount();for(let ut=0;ut<at;ut++){const Dt=z.getViewport(ut);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),k.viewport(o),z.updateMatrices(W,ut),n=z.getFrustum(),_(A,P,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===$n&&y(z,P),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,D)};function y(T,A){const P=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new kn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,f,v,null)}function x(T,A,P,b){let M=null;const D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)M=D;else if(M=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=M.uuid,V=A.uuid;let F=c[k];F===void 0&&(F={},c[k]=F);let B=F[V];B===void 0&&(B=M.clone(),F[V]=B,A.addEventListener("dispose",C)),M=B}if(M.visible=A.visible,M.wireframe=A.wireframe,b===$n?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=P}return M}function _(T,A,P,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===$n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const V=t.update(T),F=T.material;if(Array.isArray(F)){const B=V.groups;for(let H=0,W=B.length;H<W;H++){const z=B[H],Y=F[z.materialIndex];if(Y&&Y.visible){const at=x(T,Y,b,M);T.onBeforeShadow(i,T,A,P,V,at,z),i.renderBufferDirect(P,null,V,at,T,z),T.onAfterShadow(i,T,A,P,V,at,z)}}}else if(F.visible){const B=x(T,F,b,M);T.onBeforeShadow(i,T,A,P,V,B,null),i.renderBufferDirect(P,null,V,B,T,null),T.onAfterShadow(i,T,A,P,V,B,null)}}const k=T.children;for(let V=0,F=k.length;V<F;V++)_(k[V],A,P,b,M)}function C(T){T.target.removeEventListener("dispose",C);for(const P in c){const b=c[P],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const X_={[bl]:Sl,[wl]:Al,[El]:Cl,[Ns]:Tl,[Sl]:bl,[Al]:wl,[Cl]:El,[Tl]:Ns};function $_(i,t){function e(){let I=!1;const ct=new ae;let Z=null;const J=new ae(0,0,0,0);return{setMask:function(_t){Z!==_t&&!I&&(i.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){I=_t},setClear:function(_t,mt,Bt,xe,Oe){Oe===!0&&(_t*=xe,mt*=xe,Bt*=xe),ct.set(_t,mt,Bt,xe),J.equals(ct)===!1&&(i.clearColor(_t,mt,Bt,xe),J.copy(ct))},reset:function(){I=!1,Z=null,J.set(-1,0,0,0)}}}function n(){let I=!1,ct=!1,Z=null,J=null,_t=null;return{setReversed:function(mt){if(ct!==mt){const Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const xe=_t;_t=null,this.setClear(xe)}ct=mt},getReversed:function(){return ct},setTest:function(mt){mt?et(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!I&&(i.depthMask(mt),Z=mt)},setFunc:function(mt){if(ct&&(mt=X_[mt]),J!==mt){switch(mt){case bl:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=mt}},setLocked:function(mt){I=mt},setClear:function(mt){_t!==mt&&(ct&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){I=!1,Z=null,J=null,_t=null,ct=!1}}}function s(){let I=!1,ct=null,Z=null,J=null,_t=null,mt=null,Bt=null,xe=null,Oe=null;return{setTest:function(ie){I||(ie?et(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!I&&(i.stencilMask(ie),ct=ie)},setFunc:function(ie,gn,Bn){(Z!==ie||J!==gn||_t!==Bn)&&(i.stencilFunc(ie,gn,Bn),Z=ie,J=gn,_t=Bn)},setOp:function(ie,gn,Bn){(mt!==ie||Bt!==gn||xe!==Bn)&&(i.stencilOp(ie,gn,Bn),mt=ie,Bt=gn,xe=Bn)},setLocked:function(ie){I=ie},setClear:function(ie){Oe!==ie&&(i.clearStencil(ie),Oe=ie)},reset:function(){I=!1,ct=null,Z=null,J=null,_t=null,mt=null,Bt=null,xe=null,Oe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,y=null,x=null,_=null,C=null,T=null,A=new Vt(0,0,0),P=0,b=!1,M=null,D=null,k=null,V=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,W=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=W>=2);let Y=null,at={};const ut=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Gt=new ae().fromArray(ut),q=new ae().fromArray(Dt);function nt(I,ct,Z,J){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Z;Bt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const it={};it[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Ns),Xt(!1),$t(fh),et(i.CULL_FACE),U(Le);function et(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function vt(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Mt(I,ct){return h[I]!==ct?(i.bindFramebuffer(I,ct),h[I]=ct,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ct),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Lt(I,ct){let Z=f,J=!1;if(I){Z=d.get(ct),Z===void 0&&(Z=[],d.set(ct,Z));const _t=I.textures;if(Z.length!==_t.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Bt=_t.length;mt<Bt;mt++)Z[mt]=i.COLOR_ATTACHMENT0+mt;Z.length=_t.length,J=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,J=!0);J&&i.drawBuffers(Z)}function ce(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const jt={[Mn]:i.FUNC_ADD,[sp]:i.FUNC_SUBTRACT,[rp]:i.FUNC_REVERSE_SUBTRACT};jt[op]=i.MIN,jt[ap]=i.MAX;const ue={[cr]:i.ZERO,[lp]:i.ONE,[cp]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[Ml]:i.DST_COLOR,[yl]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[vp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(I,ct,Z,J,_t,mt,Bt,xe,Oe,ie){if(I===Le){v===!0&&(vt(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),I!==md){if(I!==p||ie!==b){if((m!==Mn||_!==Mn)&&(i.blendEquation(i.FUNC_ADD),m=Mn,_=Mn),ie)switch(I){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,x=null,C=null,T=null,A.set(0,0,0),P=0,p=I,b=ie}return}_t=_t||ct,mt=mt||Z,Bt=Bt||J,(ct!==m||_t!==_)&&(i.blendEquationSeparate(jt[ct],jt[_t]),m=ct,_=_t),(Z!==y||J!==x||mt!==C||Bt!==T)&&(i.blendFuncSeparate(ue[Z],ue[J],ue[mt],ue[Bt]),y=Z,x=J,C=mt,T=Bt),(xe.equals(A)===!1||Oe!==P)&&(i.blendColor(xe.r,xe.g,xe.b,Oe),A.copy(xe),P=Oe),p=I,b=!1}function Ne(I,ct){I.side===un?vt(i.CULL_FACE):et(i.CULL_FACE);let Z=I.side===Ye;ct&&(Z=!Z),Xt(Z),I.blending===Es&&I.transparent===!1?U(Le):U(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;a.setTest(J),J&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ne(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function $t(I){I!==np?(et(i.CULL_FACE),I!==D&&(I===fh?i.cullFace(i.BACK):I===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),D=I}function Pt(I){I!==k&&(H&&i.lineWidth(I),k=I)}function ne(I,ct,Z){I?(et(i.POLYGON_OFFSET_FILL),(V!==ct||F!==Z)&&(i.polygonOffset(ct,Z),V=ct,F=Z)):vt(i.POLYGON_OFFSET_FILL)}function Rt(I){I?et(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function R(I){I===void 0&&(I=i.TEXTURE0+B-1),Y!==I&&(i.activeTexture(I),Y=I)}function S(I,ct,Z){Z===void 0&&(Y===null?Z=i.TEXTURE0+B-1:Z=Y);let J=at[Z];J===void 0&&(J={type:void 0,texture:void 0},at[Z]=J),(J.type!==I||J.texture!==ct)&&(Y!==Z&&(i.activeTexture(Z),Y=Z),i.bindTexture(I,ct||it[I]),J.type=I,J.texture=ct)}function G(){const I=at[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ut(I){Gt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Gt.copy(I))}function yt(I){q.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function Yt(I,ct){let Z=c.get(ct);Z===void 0&&(Z=new WeakMap,c.set(ct,Z));let J=Z.get(I);J===void 0&&(J=i.getUniformBlockIndex(ct,I.name),Z.set(I,J))}function Ot(I,ct){const J=c.get(ct).get(I);l.get(ct)!==J&&(i.uniformBlockBinding(ct,J,I.__bindingPointIndex),l.set(ct,J))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,at={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,y=null,x=null,_=null,C=null,T=null,A=new Vt(0,0,0),P=0,b=!1,M=null,D=null,k=null,V=null,F=null,Gt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:vt,bindFramebuffer:Mt,drawBuffers:Lt,useProgram:ce,setBlending:U,setMaterial:Ne,setFlipSided:Xt,setCullFace:$t,setLineWidth:Pt,setPolygonOffset:ne,setScissorTest:Rt,activeTexture:R,bindTexture:S,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:xt,texImage3D:It,updateUBOMapping:Yt,uniformBlockBinding:Ot,texStorage2D:Wt,texStorage3D:st,texSubImage2D:Q,texSubImage3D:bt,compressedTexSubImage2D:ht,compressedTexSubImage3D:pt,scissor:Ut,viewport:yt,reset:Kt}}function cu(i,t,e,n){const s=q_(n);switch(e){case Td:return i*t;case Cd:return i*t;case Rd:return i*t*2;case Pd:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Dd:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case Ad:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Ul:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Jl:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ld:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q_(i){switch(i){case Fn:case Sd:return{byteLength:1,components:1};case wr:case wd:case Ti:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case $i:case wc:case Zn:return{byteLength:4,components:1};case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function j_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Wo("canvas")}function v(R,S,G){let K=1;const tt=Rt(R);if((tt.width>G||tt.height>G)&&(K=G/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(K*tt.width),bt=Math.floor(K*tt.height);h===void 0&&(h=g(Q,bt));const ht=S?g(Q,bt):h;return ht.width=Q,ht.height=bt,ht.getContext("2d").drawImage(R,0,0,Q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Q+"x"+bt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,S,G,K,tt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=S;if(S===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.RGBA){const bt=tt?ia:Qt.getTransfer(K);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=bt===se?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,S){let G;return R?S===null||S===$i||S===qi?G=i.DEPTH24_STENCIL8:S===Zn?G=i.DEPTH32F_STENCIL8:S===wr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===qi?G=i.DEPTH_COMPONENT24:S===Zn?G=i.DEPTH_COMPONENT32F:S===wr&&(G=i.DEPTH_COMPONENT16),G}function C(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ze&&R.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){const S=R.target;S.removeEventListener("dispose",T),P(S),S.isVideoTexture&&u.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),M(S)}function P(R){const S=n.get(R);if(S.__webglInit===void 0)return;const G=R.source,K=d.get(G);if(K){const tt=K[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(R),Object.keys(K).length===0&&d.delete(G)}n.remove(R)}function b(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const G=R.source,K=d.get(G);delete K[S.__cacheKey],o.memory.textures--}function M(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let tt=0;tt<S.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=R.textures;for(let K=0,tt=G.length;K<tt;K++){const Q=n.get(G[K]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(R)}let D=0;function k(){D=0}function V(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function F(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function B(R,S){const G=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,R,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function H(R,S){const G=n.get(R);if(R.version>0&&G.__version!==R.version){q(G,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function W(R,S){const G=n.get(R);if(R.version>0&&G.__version!==R.version){q(G,R,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function z(R,S){const G=n.get(R);if(R.version>0&&G.__version!==R.version){nt(G,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const Y={[Xi]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Dl]:i.MIRRORED_REPEAT},at={[Ze]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},ut={[Ep]:i.NEVER,[Dp]:i.ALWAYS,[Tp]:i.LESS,[Id]:i.LEQUAL,[Ap]:i.EQUAL,[Pp]:i.GEQUAL,[Cp]:i.GREATER,[Rp]:i.NOTEQUAL};function Dt(R,S){if(S.type===Zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===ma||S.magFilter===Ur||S.magFilter===Wi||S.minFilter===Un||S.minFilter===ma||S.minFilter===Ur||S.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Y[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,at[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==Ur&&S.minFilter!==Wi||S.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Gt(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));const K=S.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const Q=F(S);if(Q!==R.__cacheKey){tt[Q]===void 0&&(tt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[Q].usedTimes++;const bt=tt[R.__cacheKey];bt!==void 0&&(tt[R.__cacheKey].usedTimes--,bt.usedTimes===0&&b(S)),R.__cacheKey=Q,R.__webglTexture=tt[Q].texture}return G}function q(R,S,G){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);const tt=Gt(R,S),Q=S.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+G);const bt=n.get(Q);if(Q.version!==bt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);const ht=Qt.getPrimaries(Qt.workingColorSpace),pt=S.colorSpace===xi?null:Qt.getPrimaries(S.colorSpace),Wt=S.colorSpace===xi||ht===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let st=v(S.image,!1,s.maxTextureSize);st=ne(S,st);const xt=r.convert(S.format,S.colorSpace),It=r.convert(S.type);let Ut=x(S.internalFormat,xt,It,S.colorSpace,S.isVideoTexture);Dt(K,S);let yt;const Yt=S.mipmaps,Ot=S.isVideoTexture!==!0,Kt=bt.__version===void 0||tt===!0,I=Q.dataReady,ct=C(S,st);if(S.isDepthTexture)Ut=_(S.format===ji,S.type),Kt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,Ut,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ut,st.width,st.height,0,xt,It,null));else if(S.isDataTexture)if(Yt.length>0){Ot&&Kt&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,Yt[0].width,Yt[0].height);for(let Z=0,J=Yt.length;Z<J;Z++)yt=Yt[Z],Ot?I&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,yt.width,yt.height,xt,It,yt.data):e.texImage2D(i.TEXTURE_2D,Z,Ut,yt.width,yt.height,0,xt,It,yt.data);S.generateMipmaps=!1}else Ot?(Kt&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,st.width,st.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,xt,It,st.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,st.width,st.height,0,xt,It,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ot&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,Yt[0].width,Yt[0].height,st.depth);for(let Z=0,J=Yt.length;Z<J;Z++)if(yt=Yt[Z],S.format!==dn)if(xt!==null)if(Ot){if(I)if(S.layerUpdates.size>0){const _t=cu(yt.width,yt.height,S.format,S.type);for(const mt of S.layerUpdates){const Bt=yt.data.subarray(mt*_t/yt.data.BYTES_PER_ELEMENT,(mt+1)*_t/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,mt,yt.width,yt.height,1,xt,Bt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,st.depth,xt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ut,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,st.depth,xt,It,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ut,yt.width,yt.height,st.depth,0,xt,It,yt.data)}else{Ot&&Kt&&e.texStorage2D(i.TEXTURE_2D,ct,Ut,Yt[0].width,Yt[0].height);for(let Z=0,J=Yt.length;Z<J;Z++)yt=Yt[Z],S.format!==dn?xt!==null?Ot?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?I&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,yt.width,yt.height,xt,It,yt.data):e.texImage2D(i.TEXTURE_2D,Z,Ut,yt.width,yt.height,0,xt,It,yt.data)}else if(S.isDataArrayTexture)if(Ot){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ut,st.width,st.height,st.depth),I)if(S.layerUpdates.size>0){const Z=cu(st.width,st.height,S.format,S.type);for(const J of S.layerUpdates){const _t=st.data.subarray(J*Z/st.data.BYTES_PER_ELEMENT,(J+1)*Z/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,xt,It,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,It,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,st.width,st.height,st.depth,0,xt,It,st.data);else if(S.isData3DTexture)Ot?(Kt&&e.texStorage3D(i.TEXTURE_3D,ct,Ut,st.width,st.height,st.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,It,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,st.width,st.height,st.depth,0,xt,It,st.data);else if(S.isFramebufferTexture){if(Kt)if(Ot)e.texStorage2D(i.TEXTURE_2D,ct,Ut,st.width,st.height);else{let Z=st.width,J=st.height;for(let _t=0;_t<ct;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ut,Z,J,0,xt,It,null),Z>>=1,J>>=1}}else if(Yt.length>0){if(Ot&&Kt){const Z=Rt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Ut,Z.width,Z.height)}for(let Z=0,J=Yt.length;Z<J;Z++)yt=Yt[Z],Ot?I&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,xt,It,yt):e.texImage2D(i.TEXTURE_2D,Z,Ut,xt,It,yt);S.generateMipmaps=!1}else if(Ot){if(Kt){const Z=Rt(st);e.texStorage2D(i.TEXTURE_2D,ct,Ut,Z.width,Z.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,It,st)}else e.texImage2D(i.TEXTURE_2D,0,Ut,xt,It,st);p(S)&&m(K),bt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function nt(R,S,G){if(S.image.length!==6)return;const K=Gt(R,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const Q=n.get(tt);if(tt.version!==Q.__version||K===!0){e.activeTexture(i.TEXTURE0+G);const bt=Qt.getPrimaries(Qt.workingColorSpace),ht=S.colorSpace===xi?null:Qt.getPrimaries(S.colorSpace),pt=S.colorSpace===xi||bt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Wt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!Wt&&!st?xt[J]=v(S.image[J],!0,s.maxCubemapSize):xt[J]=st?S.image[J].image:S.image[J],xt[J]=ne(S,xt[J]);const It=xt[0],Ut=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),Yt=x(S.internalFormat,Ut,yt,S.colorSpace),Ot=S.isVideoTexture!==!0,Kt=Q.__version===void 0||K===!0,I=tt.dataReady;let ct=C(S,It);Dt(i.TEXTURE_CUBE_MAP,S);let Z;if(Wt){Ot&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Yt,It.width,It.height);for(let J=0;J<6;J++){Z=xt[J].mipmaps;for(let _t=0;_t<Z.length;_t++){const mt=Z[_t];S.format!==dn?Ut!==null?Ot?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,mt.width,mt.height,Ut,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,Yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,mt.width,mt.height,Ut,yt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,Yt,mt.width,mt.height,0,Ut,yt,mt.data)}}}else{if(Z=S.mipmaps,Ot&&Kt){Z.length>0&&ct++;const J=Rt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Yt,J.width,J.height)}for(let J=0;J<6;J++)if(st){Ot?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Ut,yt,xt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,xt[J].width,xt[J].height,0,Ut,yt,xt[J].data);for(let _t=0;_t<Z.length;_t++){const Bt=Z[_t].image[J].image;Ot?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,Bt.width,Bt.height,Ut,yt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,Yt,Bt.width,Bt.height,0,Ut,yt,Bt.data)}}else{Ot?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,yt,xt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Yt,Ut,yt,xt[J]);for(let _t=0;_t<Z.length;_t++){const mt=Z[_t];Ot?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,Ut,yt,mt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,Yt,Ut,yt,mt.image[J])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),Q.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function it(R,S,G,K,tt,Q){const bt=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),pt=x(G.internalFormat,bt,ht,G.colorSpace),Wt=n.get(S),st=n.get(G);if(st.__renderTarget=S,!Wt.__hasExternalTextures){const xt=Math.max(1,S.width>>Q),It=Math.max(1,S.height>>Q);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Q,pt,xt,It,S.depth,0,bt,ht,null):e.texImage2D(tt,Q,pt,xt,It,0,bt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,st.__webglTexture,0,Xt(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,st.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(R,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const K=S.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Q=_(S.stencilBuffer,tt),bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Xt(S);$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Q,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,R)}else{const K=S.textures;for(let tt=0;tt<K.length;tt++){const Q=K[tt],bt=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),pt=x(Q.internalFormat,bt,ht,Q.colorSpace),Wt=Xt(S);G&&$t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,pt,S.width,S.height):$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,pt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);const tt=K.__webglTexture,Q=Xt(S);if(S.depthTexture.format===Ts)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(S.depthTexture.format===ji)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Mt(R){const S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");vt(S.__webglFramebuffer,R)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),et(S.__webglDepthbuffer[K],R,!1);else{const tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),et(S.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,S,G){const K=n.get(R);S!==void 0&&it(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Mt(R)}function ce(R){const S=R.texture,G=n.get(R),K=n.get(S);R.addEventListener("dispose",A);const tt=R.textures,Q=R.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let pt=0;pt<S.mipmaps.length;pt++)G.__webglFramebuffer[ht][pt]=i.createFramebuffer()}else G.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)G.__webglFramebuffer[ht]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(bt)for(let ht=0,pt=tt.length;ht<pt;ht++){const Wt=n.get(tt[ht]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&$t(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const pt=tt[ht];G.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);const Wt=r.convert(pt.format,pt.colorSpace),st=r.convert(pt.type),xt=x(pt.internalFormat,Wt,st,pt.colorSpace,R.isXRRenderTarget===!0),It=Xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,xt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),et(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)it(G.__webglFramebuffer[ht][pt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,pt);else it(G.__webglFramebuffer[ht],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ht=0,pt=tt.length;ht<pt;ht++){const Wt=tt[ht],st=n.get(Wt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Dt(i.TEXTURE_2D,Wt),it(G.__webglFramebuffer,R,Wt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),p(Wt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),Dt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)it(G.__webglFramebuffer[pt],R,S,i.COLOR_ATTACHMENT0,ht,pt);else it(G.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ht,0);p(S)&&m(ht),e.unbindTexture()}R.depthBuffer&&Mt(R)}function jt(R){const S=R.textures;for(let G=0,K=S.length;G<K;G++){const tt=S[G];if(p(tt)){const Q=y(R),bt=n.get(tt).__webglTexture;e.bindTexture(Q,bt),m(Q),e.unbindTexture()}}}const ue=[],U=[];function Ne(R){if(R.samples>0){if($t(R)===!1){const S=R.textures,G=R.width,K=R.height;let tt=i.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(R),ht=S.length>1;if(ht)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);const Wt=n.get(S[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,tt,i.NEAREST),l===!0&&(ue.length=0,U.length=0,ue.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ue.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);const Wt=n.get(S[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Xt(R){return Math.min(s.maxSamples,R.samples)}function $t(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(R){const S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function ne(R,S){const G=R.colorSpace,K=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Gs&&G!==xi&&(Qt.getTransfer(G)===se?(K!==dn||tt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=Lt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=$t}function Y_(i,t){function e(n,s=xi){let r;const o=Qt.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return i.BYTE;if(n===wd)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===Td)return i.ALPHA;if(n===Ad)return i.RGB;if(n===dn)return i.RGBA;if(n===Cd)return i.LUMINANCE;if(n===Rd)return i.LUMINANCE_ALPHA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Pd)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Dd)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Ro||n===Po||n===Do||n===Lo)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Il||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Fl||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Fl)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===$l||n===ql||n===jl||n===Yl||n===Zl||n===Ql||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Jl||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ld||n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Z_ extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Nn extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q_={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`;class tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new He({vertexShader:K_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ex extends Zi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=new tx,p=e.getContextAttributes();let m=null,y=null;const x=[],_=[],C=new lt;let T=null;const A=new qe;A.viewport=new ae;const P=new qe;P.viewport=new ae;const b=[A,P],M=new Z_;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let nt=x[q];return nt===void 0&&(nt=new Ga,x[q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(q){let nt=x[q];return nt===void 0&&(nt=new Ga,x[q]=nt),nt.getGripSpace()},this.getHand=function(q){let nt=x[q];return nt===void 0&&(nt=new Ga,x[q]=nt),nt.getHandSpace()};function V(q){const nt=_.indexOf(q.inputSource);if(nt===-1)return;const it=x[nt];it!==void 0&&(it.update(q.inputSource,q.frame,c||o),it.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let q=0;q<x.length;q++){const nt=_[q];nt!==null&&(_[q]=null,x[q].disconnect(nt))}D=null,k=null,v.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const nt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new kn(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let nt=null,it=null,et=null;p.depth&&(et=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=p.stencil?ji:Ts,it=p.stencil?qi:$i);const vt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new kn(d.textureWidth,d.textureHeight,{format:dn,type:Fn,depthTexture:new Oc(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(q){for(let nt=0;nt<q.removed.length;nt++){const it=q.removed[nt],et=_.indexOf(it);et>=0&&(_[et]=null,x[et].disconnect(it))}for(let nt=0;nt<q.added.length;nt++){const it=q.added[nt];let et=_.indexOf(it);if(et===-1){for(let Mt=0;Mt<x.length;Mt++)if(Mt>=_.length){_.push(it),et=Mt;break}else if(_[Mt]===null){_[Mt]=it,et=Mt;break}if(et===-1)break}const vt=x[et];vt&&vt.connect(it)}}const H=new E,W=new E;function z(q,nt,it){H.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(it.matrixWorld);const et=H.distanceTo(W),vt=nt.projectionMatrix.elements,Mt=it.projectionMatrix.elements,Lt=vt[14]/(vt[10]-1),ce=vt[14]/(vt[10]+1),jt=(vt[9]+1)/vt[5],ue=(vt[9]-1)/vt[5],U=(vt[8]-1)/vt[0],Ne=(Mt[8]+1)/Mt[0],Xt=Lt*U,$t=Lt*Ne,Pt=et/(-U+Ne),ne=Pt*-U;if(nt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ne),q.translateZ(Pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),vt[10]===-1)q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Rt=Lt+Pt,R=ce+Pt,S=Xt-ne,G=$t+(et-ne),K=jt*ce/R*Rt,tt=ue*ce/R*Rt;q.projectionMatrix.makePerspective(S,G,K,tt,Rt,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Y(q,nt){nt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(nt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let nt=q.near,it=q.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(it=v.depthFar)),M.near=P.near=A.near=nt,M.far=P.far=A.far=it,(D!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,k=M.far),A.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;const et=q.parent,vt=M.cameras;Y(M,et);for(let Mt=0;Mt<vt.length;Mt++)Y(vt[Mt],et);vt.length===2?z(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),at(q,M,et)};function at(q,nt,it){it===null?q.matrix.copy(nt.matrixWorld):(q.matrix.copy(it.matrixWorld),q.matrix.invert(),q.matrix.multiply(nt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Er*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ut=null;function Dt(q,nt){if(u=nt.getViewerPose(c||o),g=nt,u!==null){const it=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let et=!1;it.length!==M.cameras.length&&(M.cameras.length=0,et=!0);for(let Mt=0;Mt<it.length;Mt++){const Lt=it[Mt];let ce=null;if(f!==null)ce=f.getViewport(Lt);else{const ue=h.getViewSubImage(d,Lt);ce=ue.viewport,Mt===0&&(t.setRenderTargetTextures(y,ue.colorTexture,d.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(y))}let jt=b[Mt];jt===void 0&&(jt=new qe,jt.layers.enable(Mt),jt.viewport=new ae,b[Mt]=jt),jt.matrix.fromArray(Lt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Lt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ce.x,ce.y,ce.width,ce.height),Mt===0&&(M.matrix.copy(jt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),et===!0&&M.cameras.push(jt)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){const Mt=h.getDepthInformation(it[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,s.renderState)}}for(let it=0;it<x.length;it++){const et=_[it],vt=x[it];et!==null&&vt!==void 0&&vt.update(et,nt,c||o)}ut&&ut(q,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Gt=new Hd;Gt.setAnimationLoop(Dt),this.setAnimationLoop=function(q){ut=q},this.dispose=function(){}}}const Oi=new En,nx=new At;function ix(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,zd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,_=y.envMapRotation;x&&(p.envMap.value=x,Oi.copy(_),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),p.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(Oi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",p));const C=x.program;n.updateUBOMapping(y,C);const T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function u(y){const x=h();y.__bindingPointIndex=x;const _=i.createBuffer(),C=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],_=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,A=_.length;T<A;T++){const P=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=P.length;b<M;b++){const D=P[b];if(f(D,T,b,C)===!0){const k=D.__offset,V=Array.isArray(D.value)?D.value:[D.value];let F=0;for(let B=0;B<V.length;B++){const H=V[B],W=v(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+F,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,_,C){const T=y.value,A=x+"_"+_;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const P=C[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return C[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){const x=y.uniforms;let _=0;const C=16;for(let A=0,P=x.length;A<P;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,D=b.length;M<D;M++){const k=b[M],V=Array.isArray(k.value)?k.value:[k.value];for(let F=0,B=V.length;F<B;F++){const H=V[F],W=v(H),z=_%C,Y=z%W.boundary,at=z+Y;_+=Y,at!==0&&C-at<W.storage&&(_+=C-at),k.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=W.storage}}}const T=_%C;return T>0&&(_+=C-T),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Fc{constructor(t={}){const{canvas:e=jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=bi,this.toneMappingExposure=1;const _=this;let C=!1,T=0,A=0,P=null,b=-1,M=null;const D=new ae,k=new ae;let V=null;const F=new Vt(0);let B=0,H=e.width,W=e.height,z=1,Y=null,at=null;const ut=new ae(0,0,H,W),Dt=new ae(0,0,H,W);let Gt=!1;const q=new Ic;let nt=!1,it=!1;const et=new At,vt=new At,Mt=new E,Lt=new ae,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function ue(){return P===null?z:1}let U=n;function Ne(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){const N="webgl2";if(U=Ne(N,w),U===null)throw Ne(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xt,$t,Pt,ne,Rt,R,S,G,K,tt,Q,bt,ht,pt,Wt,st,xt,It,Ut,yt,Yt,Ot,Kt,I;function ct(){Xt=new hv(U),Xt.init(),Ot=new Y_(U,Xt),$t=new sv(U,Xt,t,Ot),Pt=new $_(U,Xt),$t.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),ne=new fv(U),Rt=new D_,R=new j_(U,Xt,Pt,Rt,$t,Ot,ne),S=new ov(_),G=new cv(_),K=new ym(U),Kt=new nv(U,K),tt=new uv(U,K,ne,Kt),Q=new mv(U,tt,K,ne),Ut=new pv(U,$t,R),st=new rv(Rt),bt=new P_(_,S,G,Xt,$t,Kt,st),ht=new ix(_,Rt),pt=new I_,Wt=new B_(Xt),It=new ev(_,S,G,Pt,Q,f,l),xt=new W_(_,Q,$t),I=new sx(U,ne,$t,Pt),yt=new iv(U,Xt,ne),Yt=new dv(U,Xt,ne),ne.programs=bt.programs,_.capabilities=$t,_.extensions=Xt,_.properties=Rt,_.renderLists=pt,_.shadowMap=xt,_.state=Pt,_.info=ne}ct();const Z=new ex(_,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(H,W,!1))},this.getSize=function(w){return w.set(H,W)},this.setSize=function(w,N,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,W=N,e.width=Math.floor(w*z),e.height=Math.floor(N*z),X===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(H*z,W*z).floor()},this.setDrawingBufferSize=function(w,N,X){H=w,W=N,z=X,e.width=Math.floor(w*X),e.height=Math.floor(N*X),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,N,X,$){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,N,X,$),Pt.viewport(D.copy(ut).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,N,X,$){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,N,X,$),Pt.scissor(k.copy(Dt).multiplyScalar(z).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){Pt.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){Y=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(w=!0,N=!0,X=!0){let $=0;if(w){let O=!1;if(P!==null){const ot=P.texture.format;O=ot===Rc||ot===Cc||ot===Ac}if(O){const ot=P.texture.type,gt=ot===Fn||ot===$i||ot===wr||ot===qi||ot===Ec||ot===Tc,St=It.getClearColor(),wt=It.getClearAlpha(),Ft=St.r,zt=St.g,Et=St.b;gt?(g[0]=Ft,g[1]=zt,g[2]=Et,g[3]=wt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Ft,v[1]=zt,v[2]=Et,v[3]=wt,U.clearBufferiv(U.COLOR,0,v))}else $|=U.COLOR_BUFFER_BIT}N&&($|=U.DEPTH_BUFFER_BIT),X&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),pt.dispose(),Wt.dispose(),Rt.dispose(),S.dispose(),G.dispose(),Q.dispose(),Kt.dispose(),I.dispose(),bt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",rh),Z.removeEventListener("sessionend",oh),Pi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=ne.autoReset,N=xt.enabled,X=xt.autoUpdate,$=xt.needsUpdate,O=xt.type;ct(),ne.autoReset=w,xt.enabled=N,xt.autoUpdate=X,xt.needsUpdate=$,xt.type=O}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){const N=w.target;N.removeEventListener("dispose",Bt),xe(N)}function xe(w){Oe(w),Rt.remove(w)}function Oe(w){const N=Rt.get(w).programs;N!==void 0&&(N.forEach(function(X){bt.releaseProgram(X)}),w.isShaderMaterial&&bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,X,$,O,ot){N===null&&(N=ce);const gt=O.isMesh&&O.matrixWorld.determinant()<0,St=Jf(w,N,X,$,O);Pt.setMaterial($,gt);let wt=X.index,Ft=1;if($.wireframe===!0){if(wt=tt.getWireframeAttribute(X),wt===void 0)return;Ft=2}const zt=X.drawRange,Et=X.attributes.position;let Jt=zt.start*Ft,he=(zt.start+zt.count)*Ft;ot!==null&&(Jt=Math.max(Jt,ot.start*Ft),he=Math.min(he,(ot.start+ot.count)*Ft)),wt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,wt.count)):Et!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,Et.count));const de=he-Jt;if(de<0||de===1/0)return;Kt.setup(O,$,St,X,wt);let Ke,te=yt;if(wt!==null&&(Ke=K.get(wt),te=Yt,te.setIndex(Ke)),O.isMesh)$.wireframe===!0?(Pt.setLineWidth($.wireframeLinewidth*ue()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(O.isLine){let Ct=$.linewidth;Ct===void 0&&(Ct=1),Pt.setLineWidth(Ct*ue()),O.isLineSegments?te.setMode(U.LINES):O.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else O.isPoints?te.setMode(U.POINTS):O.isSprite&&te.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)te.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ct=O._multiDrawStarts,zn=O._multiDrawCounts,ee=O._multiDrawCount,vn=wt?K.get(wt).bytesPerElement:1,Ki=Rt.get($).currentProgram.getUniforms();for(let en=0;en<ee;en++)Ki.setValue(U,"_gl_DrawID",en),te.render(Ct[en]/vn,zn[en])}else if(O.isInstancedMesh)te.renderInstances(Jt,de,O.count);else if(X.isInstancedBufferGeometry){const Ct=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,zn=Math.min(X.instanceCount,Ct);te.renderInstances(Jt,de,zn)}else te.render(Jt,de)};function ie(w,N,X){w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,Ir(w,N,X),w.side=Ei,w.needsUpdate=!0,Ir(w,N,X),w.side=un):Ir(w,N,X)}this.compile=function(w,N,X=null){X===null&&(X=w),m=Wt.get(X),m.init(N),x.push(m),X.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),w!==X&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const $=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ot=O.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){const St=ot[gt];ie(St,X,O),$.add(St)}else ie(ot,X,O),$.add(ot)}),x.pop(),m=null,$},this.compileAsync=function(w,N,X=null){const $=this.compile(w,N,X);return new Promise(O=>{function ot(){if($.forEach(function(gt){Rt.get(gt).currentProgram.isReady()&&$.delete(gt)}),$.size===0){O(w);return}setTimeout(ot,10)}Xt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let gn=null;function Bn(w){gn&&gn(w)}function rh(){Pi.stop()}function oh(){Pi.start()}const Pi=new Hd;Pi.setAnimationLoop(Bn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(w){gn=w,Z.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},Z.addEventListener("sessionstart",rh),Z.addEventListener("sessionend",oh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,P),m=Wt.get(w,x.length),m.init(N),x.push(m),vt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(vt),it=this.localClippingEnabled,nt=st.init(this.clippingPlanes,it),p=pt.get(w,y.length),p.init(),y.push(p),Z.enabled===!0&&Z.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&pa(ot,N,-1/0,_.sortObjects)}pa(w,N,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(Y,at),jt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,jt&&It.addToRenderList(p,w),this.info.render.frame++,nt===!0&&st.beginShadows();const X=m.state.shadowsArray;xt.render(X,w,N),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,O=p.transmissive;if(m.setupLights(),N.isArrayCamera){const ot=N.cameras;if(O.length>0)for(let gt=0,St=ot.length;gt<St;gt++){const wt=ot[gt];lh($,O,w,wt)}jt&&It.render(w);for(let gt=0,St=ot.length;gt<St;gt++){const wt=ot[gt];ah(p,w,wt,wt.viewport)}}else O.length>0&&lh($,O,w,N),jt&&It.render(w),ah(p,w,N);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,N),Kt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],nt===!0&&st.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function pa(w,N,X,$){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){$&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(vt);const gt=Q.update(w),St=w.material;St.visible&&p.push(w,gt,St,X,Lt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const gt=Q.update(w),St=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Lt.copy(gt.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(vt)),Array.isArray(St)){const wt=gt.groups;for(let Ft=0,zt=wt.length;Ft<zt;Ft++){const Et=wt[Ft],Jt=St[Et.materialIndex];Jt&&Jt.visible&&p.push(w,gt,Jt,X,Lt.z,Et)}}else St.visible&&p.push(w,gt,St,X,Lt.z,null)}}const ot=w.children;for(let gt=0,St=ot.length;gt<St;gt++)pa(ot[gt],N,X,$)}function ah(w,N,X,$){const O=w.opaque,ot=w.transmissive,gt=w.transparent;m.setupLightsView(X),nt===!0&&st.setGlobalState(_.clippingPlanes,X),$&&Pt.viewport(D.copy($)),O.length>0&&Lr(O,N,X),ot.length>0&&Lr(ot,N,X),gt.length>0&&Lr(gt,N,X),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function lh(w,N,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new kn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Ti:Fn,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const ot=m.state.transmissionRenderTarget[$.id],gt=$.viewport||D;ot.setSize(gt.z,gt.w);const St=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(F),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),jt&&It.render(X);const wt=_.toneMapping;_.toneMapping=bi;const Ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),nt===!0&&st.setGlobalState(_.clippingPlanes,$),Lr(w,X,$),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Et=0,Jt=N.length;Et<Jt;Et++){const he=N[Et],de=he.object,Ke=he.geometry,te=he.material,Ct=he.group;if(te.side===un&&de.layers.test($.layers)){const zn=te.side;te.side=Ye,te.needsUpdate=!0,ch(de,X,$,Ke,te,Ct),te.side=zn,te.needsUpdate=!0,zt=!0}}zt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}_.setRenderTarget(St),_.setClearColor(F,B),Ft!==void 0&&($.viewport=Ft),_.toneMapping=wt}function Lr(w,N,X){const $=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ot=w.length;O<ot;O++){const gt=w[O],St=gt.object,wt=gt.geometry,Ft=$===null?gt.material:$,zt=gt.group;St.layers.test(X.layers)&&ch(St,N,X,wt,Ft,zt)}}function ch(w,N,X,$,O,ot){w.onBeforeRender(_,N,X,$,O,ot),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,N,X,$,w,ot),O.transparent===!0&&O.side===un&&O.forceSinglePass===!1?(O.side=Ye,O.needsUpdate=!0,_.renderBufferDirect(X,N,$,O,w,ot),O.side=Ei,O.needsUpdate=!0,_.renderBufferDirect(X,N,$,O,w,ot),O.side=un):_.renderBufferDirect(X,N,$,O,w,ot),w.onAfterRender(_,N,X,$,O,ot)}function Ir(w,N,X){N.isScene!==!0&&(N=ce);const $=Rt.get(w),O=m.state.lights,ot=m.state.shadowsArray,gt=O.state.version,St=bt.getParameters(w,O.state,ot,N,X),wt=bt.getProgramCacheKey(St);let Ft=$.programs;$.environment=w.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Bt),Ft=new Map,$.programs=Ft);let zt=Ft.get(wt);if(zt!==void 0){if($.currentProgram===zt&&$.lightsStateVersion===gt)return uh(w,St),zt}else St.uniforms=bt.getUniforms(w),w.onBeforeCompile(St,_),zt=bt.acquireProgram(St,wt),Ft.set(wt,zt),$.uniforms=St.uniforms;const Et=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=st.uniform),uh(w,St),$.needsLights=ep(w),$.lightsStateVersion=gt,$.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=zt,$.uniformsList=null,zt}function hh(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Uo.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function uh(w,N){const X=Rt.get(w);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Jf(w,N,X,$,O){N.isScene!==!0&&(N=ce),R.resetTextureUnits();const ot=N.fog,gt=$.isMeshStandardMaterial?N.environment:null,St=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gs,wt=($.isMeshStandardMaterial?G:S).get($.envMap||gt),Ft=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,zt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Et=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,he=!!X.morphAttributes.color;let de=bi;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(de=_.toneMapping);const Ke=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,te=Ke!==void 0?Ke.length:0,Ct=Rt.get($),zn=m.state.lights;if(nt===!0&&(it===!0||w!==M)){const an=w===M&&$.id===b;st.setState($,w,an)}let ee=!1;$.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==zn.state.version||Ct.outputColorSpace!==St||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==wt||$.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Ft||Ct.vertexTangents!==zt||Ct.morphTargets!==Et||Ct.morphNormals!==Jt||Ct.morphColors!==he||Ct.toneMapping!==de||Ct.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Ct.__version=$.version);let vn=Ct.currentProgram;ee===!0&&(vn=Ir($,N,O));let Ki=!1,en=!1,qs=!1;const fe=vn.getUniforms(),An=Ct.uniforms;if(Pt.useProgram(vn.program)&&(Ki=!0,en=!0,qs=!0),$.id!==b&&(b=$.id,en=!0),Ki||M!==w){Pt.buffers.depth.getReversed()?(et.copy(w.projectionMatrix),Zp(et),Qp(et),fe.setValue(U,"projectionMatrix",et)):fe.setValue(U,"projectionMatrix",w.projectionMatrix),fe.setValue(U,"viewMatrix",w.matrixWorldInverse);const oi=fe.map.cameraPosition;oi!==void 0&&oi.setValue(U,Mt.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&fe.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&fe.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,en=!0,qs=!0)}if(O.isSkinnedMesh){fe.setOptional(U,O,"bindMatrix"),fe.setOptional(U,O,"bindMatrixInverse");const an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),fe.setValue(U,"boneTexture",an.boneTexture,R))}O.isBatchedMesh&&(fe.setOptional(U,O,"batchingTexture"),fe.setValue(U,"batchingTexture",O._matricesTexture,R),fe.setOptional(U,O,"batchingIdTexture"),fe.setValue(U,"batchingIdTexture",O._indirectTexture,R),fe.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&fe.setValue(U,"batchingColorTexture",O._colorsTexture,R));const js=X.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&Ut.update(O,X,vn),(en||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,fe.setValue(U,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=wt,An.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&N.environment!==null&&(An.envMapIntensity.value=N.environmentIntensity),en&&(fe.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&tp(An,qs),ot&&$.fog===!0&&ht.refreshFogUniforms(An,ot),ht.refreshMaterialUniforms(An,$,z,W,m.state.transmissionRenderTarget[w.id]),Uo.upload(U,hh(Ct),An,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Uo.upload(U,hh(Ct),An,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&fe.setValue(U,"center",O.center),fe.setValue(U,"modelViewMatrix",O.modelViewMatrix),fe.setValue(U,"normalMatrix",O.normalMatrix),fe.setValue(U,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const an=$.uniformsGroups;for(let oi=0,ai=an.length;oi<ai;oi++){const dh=an[oi];I.update(dh,vn),I.bind(dh,vn)}}return vn}function tp(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function ep(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,N,X){Rt.get(w.texture).__webglTexture=N,Rt.get(w.depthTexture).__webglTexture=X;const $=Rt.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const X=Rt.get(w);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,X=0){P=w,T=N,A=X;let $=!0,O=null,ot=!1,gt=!1;if(w){const wt=Rt.get(w);if(wt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(wt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(wt.__hasExternalTextures)R.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Et=w.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&Rt.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}const Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(gt=!0);const zt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?O=zt[N][X]:O=zt[N],ot=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?O=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[X]:O=zt,D.copy(w.viewport),k.copy(w.scissor),V=w.scissorTest}else D.copy(ut).multiplyScalar(z).floor(),k.copy(Dt).multiplyScalar(z).floor(),V=Gt;if(Pt.bindFramebuffer(U.FRAMEBUFFER,O)&&$&&Pt.drawBuffers(w,O),Pt.viewport(D),Pt.scissor(k),Pt.setScissorTest(V),ot){const wt=Rt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,wt.__webglTexture,X)}else if(gt){const wt=Rt.get(w.texture),Ft=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,X||0,Ft)}b=-1},this.readRenderTargetPixels=function(w,N,X,$,O,ot,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){Pt.bindFramebuffer(U.FRAMEBUFFER,St);try{const wt=w.texture,Ft=wt.format,zt=wt.type;if(!$t.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-$&&X>=0&&X<=w.height-O&&U.readPixels(N,X,$,O,Ot.convert(Ft),Ot.convert(zt),ot)}finally{const wt=P!==null?Rt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,N,X,$,O,ot,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){const wt=w.texture,Ft=wt.format,zt=wt.type;if(!$t.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-$&&X>=0&&X<=w.height-O){Pt.bindFramebuffer(U.FRAMEBUFFER,St);const Et=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Et),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(N,X,$,O,Ot.convert(Ft),Ot.convert(zt),0);const Jt=P!==null?Rt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,Jt);const he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Yp(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Et),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.deleteBuffer(Et),U.deleteSync(he),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,X=0){w.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const $=Math.pow(2,-X),O=Math.floor(w.image.width*$),ot=Math.floor(w.image.height*$),gt=N!==null?N.x:0,St=N!==null?N.y:0;R.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,gt,St,O,ot),Pt.unbindTexture()},this.copyTextureToTexture=function(w,N,X=null,$=null,O=0){w.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],N=arguments[2],O=arguments[3]||0,X=null);let ot,gt,St,wt,Ft,zt,Et,Jt,he;const de=w.isCompressedTexture?w.mipmaps[O]:w.image;X!==null?(ot=X.max.x-X.min.x,gt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,Ft=X.min.y,zt=X.isBox3?X.min.z:0):(ot=de.width,gt=de.height,St=de.depth||1,wt=0,Ft=0,zt=0),$!==null?(Et=$.x,Jt=$.y,he=$.z):(Et=0,Jt=0,he=0);const Ke=Ot.convert(N.format),te=Ot.convert(N.type);let Ct;N.isData3DTexture?(R.setTexture3D(N,0),Ct=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Ct=U.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Ct=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const zn=U.getParameter(U.UNPACK_ROW_LENGTH),ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),vn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ki=U.getParameter(U.UNPACK_SKIP_ROWS),en=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ft),U.pixelStorei(U.UNPACK_SKIP_IMAGES,zt);const qs=w.isDataArrayTexture||w.isData3DTexture,fe=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const An=Rt.get(w),js=Rt.get(N),an=Rt.get(An.__renderTarget),oi=Rt.get(js.__renderTarget);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,an.__webglFramebuffer),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ai=0;ai<St;ai++)qs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,O,zt+ai),w.isDepthTexture?(fe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,O,he+ai),U.blitFramebuffer(wt,Ft,ot,gt,Et,Jt,ot,gt,U.DEPTH_BUFFER_BIT,U.NEAREST)):fe?U.copyTexSubImage3D(Ct,O,Et,Jt,he+ai,wt,Ft,ot,gt):U.copyTexSubImage2D(Ct,O,Et,Jt,he+ai,wt,Ft,ot,gt);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fe?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ct,O,Et,Jt,he,ot,gt,St,Ke,te,de.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,O,Et,Jt,he,ot,gt,St,Ke,de.data):U.texSubImage3D(Ct,O,Et,Jt,he,ot,gt,St,Ke,te,de):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,Et,Jt,ot,gt,Ke,te,de.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,Et,Jt,de.width,de.height,Ke,de.data):U.texSubImage2D(U.TEXTURE_2D,O,Et,Jt,ot,gt,Ke,te,de);U.pixelStorei(U.UNPACK_ROW_LENGTH,zn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,vn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ki),U.pixelStorei(U.UNPACK_SKIP_IMAGES,en),O===0&&N.generateMipmaps&&U.generateMipmap(Ct),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,N,X=null,$=null,O=0){return w.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,w=arguments[2],N=arguments[3],O=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,X,$,O)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Pt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class Xo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new Xo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oa extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new E;class $o{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $o(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jd extends Ci{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fs;const Js=new E,ps=new E,ms=new E,gs=new lt,tr=new lt,Yd=new At,eo=new E,er=new E,no=new E,hu=new lt,Ha=new lt,uu=new lt;class ox extends _e{constructor(t=new jd){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rx(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new $o(n,3,0,!1)),fs.setAttribute("uv",new $o(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;io(eo.set(-.5,-.5,0),ms,o,ps,s,r),io(er.set(.5,-.5,0),ms,o,ps,s,r),io(no.set(.5,.5,0),ms,o,ps,s,r),hu.set(0,0),Ha.set(1,0),uu.set(1,1);let a=t.ray.intersectTriangle(eo,er,no,!1,Js);if(a===null&&(io(er.set(-.5,.5,0),ms,o,ps,s,r),Ha.set(0,1),a=t.ray.intersectTriangle(eo,no,er,!1,Js),a===null))return;const l=t.ray.origin.distanceTo(Js);l<t.near||l>t.far||e.push({distance:l,point:Js.clone(),uv:on.getInterpolation(Js,eo,er,no,hu,Ha,uu,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function io(i,t,e,n,s,r){gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(tr.x=r*gs.x-s*gs.y,tr.y=s*gs.x+r*gs.y):tr.copy(gs),i.copy(t),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(Yd)}class Zd extends We{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,u=Ze,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi extends Ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qo=new E,jo=new E,du=new At,nr=new sa,so=new Hs,Wa=new E,fu=new E;class qn extends _e{constructor(t=new ge,e=new Qi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)qo.fromBufferAttribute(e,s-1),jo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qo.distanceTo(jo);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;du.copy(s).invert(),nr.copy(t.ray).applyMatrix4(du);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=u.getX(v),y=u.getX(v+1),x=ro(this,t,nr,l,m,y);x&&e.push(x)}if(this.isLineLoop){const v=u.getX(g-1),p=u.getX(f),m=ro(this,t,nr,l,v,p);m&&e.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=ro(this,t,nr,l,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=ro(this,t,nr,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ro(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),jo.fromBufferAttribute(o,r),e.distanceSqToSegment(qo,jo,Wa,fu)>n)return;Wa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Wa);if(!(l<t.near||l>t.far))return{distance:l,point:fu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const pu=new E,mu=new E;class Tr extends qn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pu.fromBufferAttribute(e,s),mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pu.distanceTo(mu);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qd extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new E,s=[],r=[],o=[],a=new E,l=new At;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kd extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ax extends Kd{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const oo=new E,Xa=new kc,$a=new kc,qa=new kc;class Jd extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new E){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(oo.subVectors(s[0],s[1]).add(s[0]),c=oo);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=oo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Xa.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,p),$a.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,p),qa.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),$a.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),qa.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Xa.calc(l),$a.calc(l),qa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function lx(i,t){const e=1-i;return e*e*t}function cx(i,t){return 2*(1-i)*i*t}function hx(i,t){return i*i*t}function _r(i,t,e,n){return lx(i,t)+cx(i,e)+hx(i,n)}function ux(i,t){const e=1-i;return e*e*e*t}function dx(i,t){const e=1-i;return 3*e*e*i*t}function fx(i,t){return 3*(1-i)*i*i*t}function px(i,t){return i*i*i*t}function xr(i,t,e,n,s){return ux(i,t)+dx(i,e)+fx(i,n)+px(i,s)}class mx extends ri{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gx extends ri{constructor(t=new E,e=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new E){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y),xr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vx extends ri{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _x extends ri{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xx extends ri{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tf extends ri{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y),_r(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yx extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(gu(a,l.x,c.x,u.x,h.x),gu(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Mx=Object.freeze({__proto__:null,ArcCurve:ax,CatmullRomCurve3:Jd,CubicBezierCurve:mx,CubicBezierCurve3:gx,EllipseCurve:Kd,LineCurve:vx,LineCurve3:_x,QuadraticBezierCurve:xx,QuadraticBezierCurve3:tf,SplineCurve:yx});class Bc extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new E,u=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Be extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function y(){const _=new E,C=new E;let T=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const b=[],M=P/r,D=M*(e-t)+t;for(let k=0;k<=s;k++){const V=k/s,F=V*l+a,B=Math.sin(F),H=Math.cos(F);C.x=D*B,C.y=-M*n+p,C.z=D*H,h.push(C.x,C.y,C.z),_.set(B,A,H).normalize(),d.push(_.x,_.y,_.z),f.push(V,1-M),b.push(g++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const M=v[b][P],D=v[b+1][P],k=v[b+1][P+1],V=v[b][P+1];(t>0||b!==0)&&(u.push(M,D,V),T+=3),(e>0||b!==r-1)&&(u.push(D,k,V),T+=3)}c.addGroup(m,T,0),m+=T}function x(_){const C=g,T=new lt,A=new E;let P=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;const D=g;for(let k=0;k<=s;k++){const F=k/s*l+a,B=Math.cos(F),H=Math.sin(F);A.x=b*H,A.y=p*M,A.z=b*B,h.push(A.x,A.y,A.z),d.push(0,M,0),T.x=B*.5+.5,T.y=H*.5*M+.5,f.push(T.x,T.y),g++}for(let k=0;k<s;k++){const V=C+k,F=D+k;_===!0?u.push(F,F+1,V):u.push(F+1,F,V),P+=3}c.addGroup(m,P,_===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zc extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new E,_=new E,C=new E;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],_),f(e[T+2],C),l(x,_,C,y)}function l(y,x,_,C){const T=C+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const b=y.clone().lerp(_,P/T),M=x.clone().lerp(_,P/T),D=T-P;for(let k=0;k<=D;k++)k===0&&P===T?A[P][k]=b:A[P][k]=b.clone().lerp(M,k/D)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){const M=Math.floor(b/2);b%2===0?(d(A[P][M+1]),d(A[P+1][M]),d(A[P][M])):(d(A[P][M+1]),d(A[P+1][M+1]),d(A[P+1][M]))}}function c(y){const x=new E;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function u(){const y=new E;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=p(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;o.push(_,1-C)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],C=o[y+4],T=Math.max(x,_,C),A=Math.min(x,_,C);T>.9&&A<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const y=new E,x=new E,_=new E,C=new E,T=new lt,A=new lt,P=new lt;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),C.copy(y).add(x).add(_).divideScalar(3);const D=p(C);v(T,M+0,y,D),v(A,M+2,x,D),v(P,M+4,_,D)}}function v(y,x,_,C){C<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.vertices,t.indices,t.radius,t.details)}}const ao=new E,lo=new E,ja=new E,co=new on;class ef extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(As*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:p,c:m}=co;if(v.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),co.getNormal(ja),h[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const x=(y+1)%3,_=h[y],C=h[x],T=co[u[y]],A=co[u[x]],P=`${_}_${C}`,b=`${C}_${_}`;b in d&&d[b]?(ja.dot(d[b].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(A.x,A.y,A.z)),d[b]=null):P in d||(d[P]={index0:c[y],index1:c[x],normal:ja.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:p}=d[g];ao.fromBufferAttribute(a,v),lo.fromBufferAttribute(a,p),f.push(ao.x,ao.y,ao.z),f.push(lo.x,lo.y,lo.z)}this.setAttribute("position",new qt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}const bx={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=nf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=Ax(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)h=i[g],d=i[g+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Ar(r,o,e,a,l,f,0),o}};function nf(i,t,e,n,s){let r,o;if(s===kx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=vu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=vu(r,i[r],i[r+1],o);return o&&aa(o,o.next)&&(Rr(o),o=o.next),o}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(aa(e,e.next)||ve(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?wx(i,n,s,r):Sx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Rr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ex(Yi(i),t,e),Ar(i,t,e,n,s,r,2)):o===2&&Tx(i,t,e,n,s,r):Ar(Yi(i),t,e,n,s,r,1);break}}}function Sx(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Ms(s,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wx(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=a>l?a>c?a:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=ac(f,g,t,e,n),y=ac(v,p,t,e,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Ms(a,u,l,h,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ms(a,u,l,h,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Ms(a,u,l,h,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ms(a,u,l,h,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ex(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!aa(s,r)&&sf(s,n,n.next,r)&&Cr(s,r)&&Cr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Rr(n),Rr(n.next),n=i=r),n=n.next}while(n!==i);return Yi(n)}function Tx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nx(o,a)){let l=rf(o,a);o=Yi(o,o.next),l=Yi(l,l.next),Ar(o,t,e,n,s,r,0),Ar(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ax(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=nf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ux(c));for(s.sort(Cx),r=0;r<s.length;r++)e=Rx(s[r],e);return e}function Cx(i,t){return i.x-t.x}function Rx(i,t){const e=Px(i,t);if(!e)return t;const n=rf(e,i);return Yi(n,n.next),Yi(e,e.next)}function Px(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ms(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Cr(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Dx(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function Dx(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function Lx(i,t,e,n){let s=i;do s.z===0&&(s.z=ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ix(s)}function Ix(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ux(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ms(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Nx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ox(i,t)&&(Cr(i,t)&&Cr(t,i)&&Fx(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||aa(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function aa(i,t){return i.x===t.x&&i.y===t.y}function sf(i,t,e,n){const s=uo(ve(i,t,e)),r=uo(ve(i,t,n)),o=uo(ve(e,n,i)),a=uo(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&ho(i,e,t)||r===0&&ho(i,n,t)||o===0&&ho(e,i,n)||a===0&&ho(e,t,n))}function ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function uo(i){return i>0?1:i<0?-1:0}function Ox(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Cr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Fx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rf(i,t){const e=new lc(i.i,i.x,i.y),n=new lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vu(i,t,e,n){const s=new lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Vc{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Vc.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];_u(t),xu(n,t);let o=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,xu(n,e[l]);const a=bx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function _u(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class bs extends zc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bs(t.radius,t.detail)}}class Gc extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new E,d=new E,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const T=C/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+x*a),h.y=t*Math.cos(o+x*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(T+_,1-x),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=u[m][y+1],_=u[m][y],C=u[m+1][y],T=u[m+1][y+1];(m!==0||o>0)&&f.push(x,_,T),(m!==n-1||l<Math.PI)&&f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gi extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new E,h=new E,d=new E;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(v,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Hc extends ge{constructor(t=new tf(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,l=new E,c=new lt;let u=new E;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function v(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),y(),m()}function p(x){u=t.getPointAt(x/e,u);const _=o.normals[x],C=o.binormals[x];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,P=Math.sin(A),b=-Math.cos(A);l.x=b*_.x+P*C.x,l.y=b*_.y+P*C.y,l.z=b*_.z+P*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const C=(s+1)*(x-1)+(_-1),T=(s+1)*x+(_-1),A=(s+1)*x+_,P=(s+1)*(x-1)+_;g.push(C,T,P),g.push(T,A,P)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)c.x=x/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Hc(new Mx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Bx extends He{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ai extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zx extends Ci{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Wc extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vx extends Wc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ya=new At,yu=new E,Mu=new E;class of{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const bu=new At,ir=new E,Za=new E;class Gx extends of{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bu)}}class Hx extends Wc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wx extends of{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qa extends Wc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Wx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Su(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Su();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Su(){return performance.now()}const wu=new At;class af{constructor(t,e,n=0,s=1/0){this.ray=new sa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(t,e=!0,n=[]){return cc(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cc(t[s],this,n,e);return n.sort(Eu),n}}function Eu(i,t){return i.distance-t.distance}function cc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)cc(r[o],t,e,!0)}}class Tu{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $x extends Tr{constructor(t=10,e=10,n=4473924,s=8947848){n=new Vt(n),s=new Vt(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,g=-a;d<=e;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const v=d===r?n:s;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const u=new ge;u.setAttribute("position",new qt(l,3)),u.setAttribute("color",new qt(c,3));const h=new Qi({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class lf extends Zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);const Au={type:"change"},Xc={type:"start"},cf={type:"end"},fo=new sa,Cu=new Dn,qx=Math.cos(70*Si.DEG2RAD),we=new E,Je=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ka=1e-6;class jx extends lf{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new Ee,this._lastTargetPosition=new E,this._quat=new Ee().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Tu,this._sphericalDelta=new Tu,this._scale=1,this._panOffset=new E,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new E,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Zx.bind(this),this._onPointerDown=Yx.bind(this),this._onPointerUp=Qx.bind(this),this._onContextMenu=sy.bind(this),this._onMouseWheel=ty.bind(this),this._onKeyDown=ey.bind(this),this._onTouchStart=ny.bind(this),this._onTouchMove=iy.bind(this),this._onMouseDown=Kx.bind(this),this._onMouseMove=Jx.bind(this),this._interceptControlDown=ry.bind(this),this._interceptControlUp=oy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Au),this.update(),this.state=oe.NONE}update(t=null){const e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Je:n>Math.PI&&(n-=Je),s<-Math.PI?s+=Je:s>Math.PI&&(s-=Je),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=we.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new E(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fo.origin.copy(this.object.position),fo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fo.direction))<qx?this.object.lookAt(this.target):(Cu.setFromNormalAndCoplanarPoint(this.object.up,this.target),fo.intersectPlane(Cu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ka||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ka||this._lastTargetPosition.distanceToSquared(this.target)>Ka?(this.dispatchEvent(Au),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Je/60*this.autoRotateSpeed*t:Je/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;we.copy(s).sub(this.target);let r=we.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Yx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Zx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cf),this.state=oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Kx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case Jn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case Jn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Xc)}function Jx(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ty(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(Xc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cf))}function ey(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function ny(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Mi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case Mi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case Mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Xc)}function iy(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function sy(i){this.enabled!==!1&&i.preventDefault()}function ry(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Fi=new af,ze=new E,pi=new E,me=new Ee,Ru={X:new E(1,0,0),Y:new E(0,1,0),Z:new E(0,0,1)},Ja={type:"change"},Pu={type:"mouseDown",mode:null},Du={type:"mouseUp",mode:null},Lu={type:"objectChange"};class ay extends lf{constructor(t,e=null){super(void 0,e);const n=new fy(this);this._root=n;const s=new py;this._gizmo=s,n.add(s);const r=new my;this._plane=r,n.add(r);const o=this;function a(x,_){let C=_;Object.defineProperty(o,x,{get:function(){return C!==void 0?C:_},set:function(T){C!==T&&(C=T,r[x]=T,s[x]=T,o.dispatchEvent({type:x+"-changed",value:T}),o.dispatchEvent(Ja))}}),o[x]=_,r[x]=_,s[x]=_}a("camera",t),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);const l=new E,c=new E,u=new Ee,h=new Ee,d=new E,f=new Ee,g=new E,v=new E,p=new E,m=0,y=new E;a("worldPosition",l),a("worldPositionStart",c),a("worldQuaternion",u),a("worldQuaternionStart",h),a("cameraPosition",d),a("cameraQuaternion",f),a("pointStart",g),a("pointEnd",v),a("rotationAxis",p),a("rotationAngle",m),a("eye",y),this._offset=new E,this._startNorm=new E,this._endNorm=new E,this._cameraScale=new E,this._parentPosition=new E,this._parentQuaternion=new Ee,this._parentQuaternionInv=new Ee,this._parentScale=new E,this._worldScaleStart=new E,this._worldQuaternionInv=new Ee,this._worldScale=new E,this._positionStart=new E,this._quaternionStart=new Ee,this._scaleStart=new E,this._getPointer=ly.bind(this),this._onPointerDown=hy.bind(this),this._onPointerHover=cy.bind(this),this._onPointerMove=uy.bind(this),this._onPointerUp=dy.bind(this),e!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&Fi.setFromCamera(t,this.camera);const e=tl(this._gizmo.picker[this.mode],Fi);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&Fi.setFromCamera(t,this.camera);const e=tl(this._plane,Fi,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,Pu.mode=this.mode,this.dispatchEvent(Pu)}}pointerMove(t){const e=this.axis,n=this.mode,s=this.object;let r=this.space;if(n==="scale"?r="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(r="world"),s===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&Fi.setFromCamera(t,this.camera);const o=tl(this._plane,Fi,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),s.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(s.position.applyQuaternion(me.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.position.applyQuaternion(this._quaternionStart)),r==="world"&&(s.parent&&s.position.add(ze.setFromMatrixPosition(s.parent.matrixWorld)),e.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.parent&&s.position.sub(ze.setFromMatrixPosition(s.parent.matrixWorld)))),s.position.x=Math.max(this.minX,Math.min(this.maxX,s.position.x)),s.position.y=Math.max(this.minY,Math.min(this.maxY,s.position.y)),s.position.z=Math.max(this.minZ,Math.min(this.maxZ,s.position.z));else if(n==="scale"){if(e.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),pi.set(a,a,a)}else ze.copy(this.pointStart),pi.copy(this.pointEnd),ze.applyQuaternion(this._worldQuaternionInv),pi.applyQuaternion(this._worldQuaternionInv),pi.divide(ze),e.search("X")===-1&&(pi.x=1),e.search("Y")===-1&&(pi.y=1),e.search("Z")===-1&&(pi.z=1);s.scale.copy(this._scaleStart).multiply(pi),this.scaleSnap&&(e.search("X")!==-1&&(s.scale.x=Math.round(s.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(s.scale.y=Math.round(s.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(s.scale.z=Math.round(s.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const a=20/this.worldPosition.distanceTo(ze.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(ze.copy(this.rotationAxis).cross(this.eye))*a):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(Ru[e]),ze.copy(Ru[e]),r==="local"&&ze.applyQuaternion(this.worldQuaternion),ze.cross(this.eye),ze.length()===0?l=!0:this.rotationAngle=this._offset.dot(ze.normalize())*a),(e==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&e!=="E"&&e!=="XYZE"?(s.quaternion.copy(this._quaternionStart),s.quaternion.multiply(me.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),s.quaternion.copy(me.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),s.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Ja),this.dispatchEvent(Lu)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(Du.mode=this.mode,this.dispatchEvent(Du)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Ja),this.dispatchEvent(Lu),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Fi}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}}function ly(i){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:i.button};{const t=this.domElement.getBoundingClientRect();return{x:(i.clientX-t.left)/t.width*2-1,y:-(i.clientY-t.top)/t.height*2+1,button:i.button}}}function cy(i){if(this.enabled)switch(i.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(i));break}}function hy(i){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(i)),this.pointerDown(this._getPointer(i)))}function uy(i){this.enabled&&this.pointerMove(this._getPointer(i))}function dy(i){this.enabled&&(this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(i)))}function tl(i,t,e){const n=t.intersectObject(i,!0);for(let s=0;s<n.length;s++)if(n[s].object.visible||e)return n[s];return!1}const po=new En,le=new E(0,1,0),Iu=new E(0,0,0),Uu=new At,mo=new Ee,No=new Ee,Cn=new E,Nu=new At,dr=new E(1,0,0),Bi=new E(0,1,0),fr=new E(0,0,1),go=new E,sr=new E,rr=new E;class fy extends _e{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){const e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}}class py extends _e{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const t=new Ri({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new Qi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=t.clone();n.opacity=.15;const s=e.clone();s.opacity=.5;const r=t.clone();r.color.setHex(16711680);const o=t.clone();o.color.setHex(65280);const a=t.clone();a.color.setHex(255);const l=t.clone();l.color.setHex(16711680),l.opacity=.5;const c=t.clone();c.color.setHex(65280),c.opacity=.5;const u=t.clone();u.color.setHex(255),u.opacity=.5;const h=t.clone();h.opacity=.25;const d=t.clone();d.color.setHex(16776960),d.opacity=.25,t.clone().color.setHex(16776960);const g=t.clone();g.color.setHex(7895160);const v=new Be(0,.04,.1,12);v.translate(0,.05,0);const p=new pe(.08,.08,.08);p.translate(0,.04,0);const m=new ge;m.setAttribute("position",new qt([0,0,0,1,0,0],3));const y=new Be(.0075,.0075,.5,3);y.translate(0,.25,0);function x(B,H){const W=new Gi(B,.0075,3,64,H*Math.PI*2);return W.rotateY(Math.PI/2),W.rotateX(Math.PI/2),W}function _(){const B=new ge;return B.setAttribute("position",new qt([0,0,0,1,1,1],3)),B}const C={X:[[new rt(v,r),[.5,0,0],[0,0,-Math.PI/2]],[new rt(v,r),[-.5,0,0],[0,0,Math.PI/2]],[new rt(y,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new rt(v,o),[0,.5,0]],[new rt(v,o),[0,-.5,0],[Math.PI,0,0]],[new rt(y,o)]],Z:[[new rt(v,a),[0,0,.5],[Math.PI/2,0,0]],[new rt(v,a),[0,0,-.5],[-Math.PI/2,0,0]],[new rt(y,a),null,[Math.PI/2,0,0]]],XYZ:[[new rt(new bs(.1,0),h.clone()),[0,0,0]]],XY:[[new rt(new pe(.15,.15,.01),u.clone()),[.15,.15,0]]],YZ:[[new rt(new pe(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new pe(.15,.15,.01),c.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},T={X:[[new rt(new Be(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new rt(new Be(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new rt(new Be(.2,0,.6,4),n),[0,.3,0]],[new rt(new Be(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new rt(new Be(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new rt(new Be(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new rt(new bs(.2,0),n)]],XY:[[new rt(new pe(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new rt(new pe(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new pe(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},A={START:[[new rt(new bs(.01,2),s),null,null,null,"helper"]],END:[[new rt(new bs(.01,2),s),null,null,null,"helper"]],DELTA:[[new qn(_(),s),null,null,null,"helper"]],X:[[new qn(m,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new qn(m,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new qn(m,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},P={XYZE:[[new rt(x(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new rt(x(.5,.5),r)]],Y:[[new rt(x(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new rt(x(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new rt(x(.75,1),d),null,[0,Math.PI/2,0]]]},b={AXIS:[[new qn(m,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},M={XYZE:[[new rt(new Gc(.25,10,8),n)]],X:[[new rt(new Gi(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new rt(new Gi(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new rt(new Gi(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new rt(new Gi(.75,.1,2,24),n)]]},D={X:[[new rt(p,r),[.5,0,0],[0,0,-Math.PI/2]],[new rt(y,r),[0,0,0],[0,0,-Math.PI/2]],[new rt(p,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new rt(p,o),[0,.5,0]],[new rt(y,o)],[new rt(p,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new rt(p,a),[0,0,.5],[Math.PI/2,0,0]],[new rt(y,a),[0,0,0],[Math.PI/2,0,0]],[new rt(p,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new rt(new pe(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new rt(new pe(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new pe(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new rt(new pe(.1,.1,.1),h.clone())]]},k={X:[[new rt(new Be(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new rt(new Be(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new rt(new Be(.2,0,.6,4),n),[0,.3,0]],[new rt(new Be(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new rt(new Be(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new rt(new Be(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new rt(new pe(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new rt(new pe(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new pe(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new rt(new pe(.2,.2,.2),n),[0,0,0]]]},V={X:[[new qn(m,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new qn(m,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new qn(m,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function F(B){const H=new _e;for(const W in B)for(let z=B[W].length;z--;){const Y=B[W][z][0].clone(),at=B[W][z][1],ut=B[W][z][2],Dt=B[W][z][3],Gt=B[W][z][4];Y.name=W,Y.tag=Gt,at&&Y.position.set(at[0],at[1],at[2]),ut&&Y.rotation.set(ut[0],ut[1],ut[2]),Dt&&Y.scale.set(Dt[0],Dt[1],Dt[2]),Y.updateMatrix();const q=Y.geometry.clone();q.applyMatrix4(Y.matrix),Y.geometry=q,Y.renderOrder=1/0,Y.position.set(0,0,0),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),H.add(Y)}return H}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=F(C)),this.add(this.gizmo.rotate=F(P)),this.add(this.gizmo.scale=F(D)),this.add(this.picker.translate=F(T)),this.add(this.picker.rotate=F(M)),this.add(this.picker.scale=F(k)),this.add(this.helper.translate=F(A)),this.add(this.helper.rotate=F(b)),this.add(this.helper.scale=F(V)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){const n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:No;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let s=[];s=s.concat(this.picker[this.mode].children),s=s.concat(this.gizmo[this.mode].children),s=s.concat(this.helper[this.mode].children);for(let r=0;r<s.length;r++){const o=s[r];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(me.setFromEuler(po.set(0,0,0)),o.quaternion.copy(n).multiply(me),Math.abs(le.copy(dr).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(me.setFromEuler(po.set(0,0,Math.PI/2)),o.quaternion.copy(n).multiply(me),Math.abs(le.copy(Bi).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(me.setFromEuler(po.set(0,Math.PI/2,0)),o.quaternion.copy(n).multiply(me),Math.abs(le.copy(fr).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(me.setFromEuler(po.set(0,Math.PI/2,0)),le.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(Uu.lookAt(Iu,le,Bi)),o.quaternion.multiply(me),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),ze.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),ze.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(ze),o.visible=this.dragging):(o.quaternion.copy(n),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(le.copy(dr).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(le.copy(Bi).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(le.copy(fr).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(le.copy(fr).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(le.copy(dr).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(le.copy(Bi).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(mo.copy(n),le.copy(this.eye).applyQuaternion(me.copy(n).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(Uu.lookAt(this.eye,Iu,Bi)),o.name==="X"&&(me.setFromAxisAngle(dr,Math.atan2(-le.y,le.z)),me.multiplyQuaternions(mo,me),o.quaternion.copy(me)),o.name==="Y"&&(me.setFromAxisAngle(Bi,Math.atan2(le.x,le.z)),me.multiplyQuaternions(mo,me),o.quaternion.copy(me)),o.name==="Z"&&(me.setFromAxisAngle(fr,Math.atan2(le.y,le.x)),me.multiplyQuaternions(mo,me),o.quaternion.copy(me))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis||this.axis.split("").some(function(l){return o.name===l}))&&(o.material.color.setHex(16776960),o.material.opacity=1)}super.updateMatrixWorld(t)}}class my extends rt{constructor(){super(new Ws(1e5,1e5,2,2),new Ri({visible:!1,wireframe:!0,side:un,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),go.copy(dr).applyQuaternion(e==="local"?this.worldQuaternion:No),sr.copy(Bi).applyQuaternion(e==="local"?this.worldQuaternion:No),rr.copy(fr).applyQuaternion(e==="local"?this.worldQuaternion:No),le.copy(sr),this.mode){case"translate":case"scale":switch(this.axis){case"X":le.copy(this.eye).cross(go),Cn.copy(go).cross(le);break;case"Y":le.copy(this.eye).cross(sr),Cn.copy(sr).cross(le);break;case"Z":le.copy(this.eye).cross(rr),Cn.copy(rr).cross(le);break;case"XY":Cn.copy(rr);break;case"YZ":Cn.copy(go);break;case"XZ":le.copy(rr),Cn.copy(sr);break;case"XYZ":case"E":Cn.set(0,0,0);break}break;case"rotate":default:Cn.set(0,0,0)}Cn.length()===0?this.quaternion.copy(this.cameraQuaternion):(Nu.lookAt(ze.set(0,0,0),Cn,le),this.quaternion.setFromRotationMatrix(Nu)),super.updateMatrixWorld(t)}}class gy extends oa{constructor(){super();const t=new pe;t.deleteAttribute("uv");const e=new Ai({side:Ye}),n=new Ai,s=new Hx(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new rt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new rt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new rt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new rt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new rt(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new rt(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new rt(t,vs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new rt(t,vs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new rt(t,vs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new rt(t,vs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const p=new rt(t,vs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new rt(t,vs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function vs(i){const t=new Ri;return t.color.setScalar(i),t}function $c(i,t,{exposure:e=.82,envStrength:n=.5}={}){i.outputColorSpace=Re,i.toneMapping=Sc,i.toneMappingExposure=e;const s=new rc(i);t.environment=s.fromScene(new gy,.04).texture,t.environmentIntensity=n,s.dispose()}function qc(i){i.add(new Vx(16777215,6121078,.5));const t=new Qa(16774374,1.75);t.position.set(420,900,520),i.add(t),i.add(t.target);const e=new Qa(14083839,.45);e.position.set(-600,300,-200),i.add(e);const n=new Qa(16777215,.5);return n.position.set(-200,400,-800),i.add(n),t}function vy(){const i=document.createElement("canvas");i.width=16,i.height=512;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#2c3d52"),e.addColorStop(.55,"#1a2430"),e.addColorStop(1,"#10161d"),t.fillStyle=e,t.fillRect(0,0,16,512);const n=new Qd(i);return n.colorSpace=Re,n}const Oo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class $s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _y=new Uc(-1,1,1,-1,0,1);class xy extends ge{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const yy=new xy;class jc{constructor(t){this._mesh=new rt(yy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_y)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class My extends $s{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yi.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new jc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ou extends $s{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class by extends $s{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Sy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ti}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new My(Oo),this.copyPass.material.blending=Le,this.clock=new Xx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ou!==void 0&&(o instanceof Ou?n=!0:o instanceof by&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wy extends $s{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const vo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new At},cameraProjectionMatrixInverse:{value:new At},cameraWorldMatrix:{value:new At},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new E(-1,-1,-1)},sceneBoxMax:{value:new E(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},_o={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},el={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Ey(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Ty(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=e[o],l=2*Math.PI*a/n,c=new E(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Zd(s,t,t);return r.wrapS=Xi,r.wrapT=Xi,r.needsUpdate=!0,r}function Ty(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}const xo={defines:{SAMPLES:16,SAMPLE_VECTORS:hf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraProjectionMatrixInverse:{value:new At},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function hf(i,t,e){const n=Ay(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Ay(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new E(Math.cos(r),Math.sin(r),o))}return n}class Cy{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),u=(3-Math.sqrt(3))/6,h=(l+c)*u,d=l-h,f=c-h,g=t-d,v=e-f;let p,m;g>v?(p=1,m=0):(p=0,m=1);const y=g-p+u,x=v-m+u,_=g-1+2*u,C=v-1+2*u,T=l&255,A=c&255,P=this.perm[T+this.perm[A]]%12,b=this.perm[T+p+this.perm[A+m]]%12,M=this.perm[T+1+this.perm[A+1]]%12;let D=.5-g*g-v*v;D<0?n=0:(D*=D,n=D*D*this.dot(this.grad3[P],g,v));let k=.5-y*y-x*x;k<0?s=0:(k*=k,s=k*k*this.dot(this.grad3[b],y,x));let V=.5-_*_-C*C;return V<0?r=0:(V*=V,r=V*V*this.dot(this.grad3[M],_,C)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a;const c=(t+e+n)*.3333333333333333,u=Math.floor(t+c),h=Math.floor(e+c),d=Math.floor(n+c),f=1/6,g=(u+h+d)*f,v=u-g,p=h-g,m=d-g,y=t-v,x=e-p,_=n-m;let C,T,A,P,b,M;y>=x?x>=_?(C=1,T=0,A=0,P=1,b=1,M=0):y>=_?(C=1,T=0,A=0,P=1,b=0,M=1):(C=0,T=0,A=1,P=1,b=0,M=1):x<_?(C=0,T=0,A=1,P=0,b=1,M=1):y<_?(C=0,T=1,A=0,P=0,b=1,M=1):(C=0,T=1,A=0,P=1,b=1,M=0);const D=y-C+f,k=x-T+f,V=_-A+f,F=y-P+2*f,B=x-b+2*f,H=_-M+2*f,W=y-1+3*f,z=x-1+3*f,Y=_-1+3*f,at=u&255,ut=h&255,Dt=d&255,Gt=this.perm[at+this.perm[ut+this.perm[Dt]]]%12,q=this.perm[at+C+this.perm[ut+T+this.perm[Dt+A]]]%12,nt=this.perm[at+P+this.perm[ut+b+this.perm[Dt+M]]]%12,it=this.perm[at+1+this.perm[ut+1+this.perm[Dt+1]]]%12;let et=.6-y*y-x*x-_*_;et<0?s=0:(et*=et,s=et*et*this.dot3(this.grad3[Gt],y,x,_));let vt=.6-D*D-k*k-V*V;vt<0?r=0:(vt*=vt,r=vt*vt*this.dot3(this.grad3[q],D,k,V));let Mt=.6-F*F-B*B-H*H;Mt<0?o=0:(Mt*=Mt,o=Mt*Mt*this.dot3(this.grad3[nt],F,B,H));let Lt=.6-W*W-z*z-Y*Y;return Lt<0?a=0:(Lt*=Lt,a=Lt*Lt*this.dot3(this.grad3[it],W,z,Y)),32*(s+r+o+a)}noise4d(t,e,n,s){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,h,d,f,g;const v=(t+e+n+s)*l,p=Math.floor(t+v),m=Math.floor(e+v),y=Math.floor(n+v),x=Math.floor(s+v),_=(p+m+y+x)*c,C=p-_,T=m-_,A=y-_,P=x-_,b=t-C,M=e-T,D=n-A,k=s-P,V=b>M?32:0,F=b>D?16:0,B=M>D?8:0,H=b>k?4:0,W=M>k?2:0,z=D>k?1:0,Y=V+F+B+H+W+z,at=o[Y][0]>=3?1:0,ut=o[Y][1]>=3?1:0,Dt=o[Y][2]>=3?1:0,Gt=o[Y][3]>=3?1:0,q=o[Y][0]>=2?1:0,nt=o[Y][1]>=2?1:0,it=o[Y][2]>=2?1:0,et=o[Y][3]>=2?1:0,vt=o[Y][0]>=1?1:0,Mt=o[Y][1]>=1?1:0,Lt=o[Y][2]>=1?1:0,ce=o[Y][3]>=1?1:0,jt=b-at+c,ue=M-ut+c,U=D-Dt+c,Ne=k-Gt+c,Xt=b-q+2*c,$t=M-nt+2*c,Pt=D-it+2*c,ne=k-et+2*c,Rt=b-vt+3*c,R=M-Mt+3*c,S=D-Lt+3*c,G=k-ce+3*c,K=b-1+4*c,tt=M-1+4*c,Q=D-1+4*c,bt=k-1+4*c,ht=p&255,pt=m&255,Wt=y&255,st=x&255,xt=a[ht+a[pt+a[Wt+a[st]]]]%32,It=a[ht+at+a[pt+ut+a[Wt+Dt+a[st+Gt]]]]%32,Ut=a[ht+q+a[pt+nt+a[Wt+it+a[st+et]]]]%32,yt=a[ht+vt+a[pt+Mt+a[Wt+Lt+a[st+ce]]]]%32,Yt=a[ht+1+a[pt+1+a[Wt+1+a[st+1]]]]%32;let Ot=.6-b*b-M*M-D*D-k*k;Ot<0?u=0:(Ot*=Ot,u=Ot*Ot*this.dot4(r[xt],b,M,D,k));let Kt=.6-jt*jt-ue*ue-U*U-Ne*Ne;Kt<0?h=0:(Kt*=Kt,h=Kt*Kt*this.dot4(r[It],jt,ue,U,Ne));let I=.6-Xt*Xt-$t*$t-Pt*Pt-ne*ne;I<0?d=0:(I*=I,d=I*I*this.dot4(r[Ut],Xt,$t,Pt,ne));let ct=.6-Rt*Rt-R*R-S*S-G*G;ct<0?f=0:(ct*=ct,f=ct*ct*this.dot4(r[yt],Rt,R,S,G));let Z=.6-K*K-tt*tt-Q*Q-bt*bt;return Z<0?g=0:(Z*=Z,g=Z*Z*this.dot4(r[Yt],K,tt,Q,bt)),27*(u+h+d+f+g)}}class Pn extends $s{constructor(t,e,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ey(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new kn(this.width,this.height,{type:Ti}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new He({defines:Object.assign({},vo.defines),uniforms:yi.clone(vo.uniforms),vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader,blending:Le,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new zx,this.normalMaterial.blending=Le,this.pdMaterial=new He({defines:Object.assign({},xo.defines),uniforms:yi.clone(xo.uniforms),vertexShader:xo.vertexShader,fragmentShader:xo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new He({defines:Object.assign({},_o.defines),uniforms:yi.clone(_o.uniforms),vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader,blending:Le}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new He({uniforms:yi.clone(Oo.uniforms),vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ml,blendDst:cr,blendEquation:Mn,blendSrcAlpha:yl,blendDstAlpha:cr,blendEquationAlpha:Mn}),this.blendMaterial=new He({uniforms:yi.clone(el.uniforms),vertexShader:el.vertexShader,fragmentShader:el.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:md,blendSrc:Ml,blendDst:cr,blendEquation:Mn,blendSrcAlpha:yl,blendDstAlpha:cr,blendEquationAlpha:Mn}),this.fsQuad=new jc(null),this.originalClearColor=new Vt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Oc,this.depthTexture.format=ji,this.depthTexture.type=qi,this.normalRenderTarget=new kn(this.width,this.height,{minFilter:Ze,magFilter:Ze,type:Ti,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=hf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Pn.OUTPUT.Off:break;case Pn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Pn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Pn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Pn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Pn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Pn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){const e=new Cy,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const r=new Zd(s,t,t,dn,Fn);return r.wrapS=Xi,r.wrapT=Xi,r.needsUpdate=!0,r}}Pn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ry={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Py extends $s{constructor(){super();const t=Ry;this.uniforms=yi.clone(t.uniforms),this.material=new Bx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new jc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_d?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Md&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Dy(i,t=Math.PI/3){const e=Math.cos(t),n=(1+1e-10)*100,s=[new E,new E,new E],r=new E,o=new E,a=new E,l=new E;function c(v){const p=~~(v.x*n),m=~~(v.y*n),y=~~(v.z*n);return`${p},${m},${y}`}const u=i.index?i.toNonIndexed():i,h=u.attributes.position,d={};for(let v=0,p=h.count/3;v<p;v++){const m=3*v,y=s[0].fromBufferAttribute(h,m+0),x=s[1].fromBufferAttribute(h,m+1),_=s[2].fromBufferAttribute(h,m+2);r.subVectors(_,x),o.subVectors(y,x);const C=new E().crossVectors(r,o).normalize();for(let T=0;T<3;T++){const A=s[T],P=c(A);P in d||(d[P]=[]),d[P].push(C)}}const f=new Float32Array(h.count*3),g=new pn(f,3,!1);for(let v=0,p=h.count/3;v<p;v++){const m=3*v,y=s[0].fromBufferAttribute(h,m+0),x=s[1].fromBufferAttribute(h,m+1),_=s[2].fromBufferAttribute(h,m+2);r.subVectors(_,x),o.subVectors(y,x),a.crossVectors(r,o).normalize();for(let C=0;C<3;C++){const T=s[C],A=c(T),P=d[A];l.set(0,0,0);for(let b=0,M=P.length;b<M;b++){const D=P[b];a.dot(D)>e&&l.add(D)}l.normalize(),g.setXYZ(m+C,l.x,l.y,l.z)}}return u.setAttribute("normal",g),u}const uf=i=>{try{return Dy(i,Si.degToRad(38))}catch{return i.computeVertexNormals(),i}},Nt={parts:new Map,list:[],colors:{},customNames:{},ready:!1,tri:null,tricol:null,lin:null,lincol:null},Ly=[["Beam","Beams"],["Connector","Connectors"],["Pin","Pins"],["Axle","Axles"],["Gear","Gears & Chain"],["Chain","Gears & Chain"],["Sprocket","Gears & Chain"],["Turntable","Gears & Chain"],["Wheel","Wheels & Tires"],["Tire","Wheels & Tires"],["Rubber","Wheels & Tires"],["Track","Wheels & Tires"],["Traction","Wheels & Tires"],["Pulley","Wheels & Tires"],["Plate","Plates & Panels"],["Plaque","Plates & Panels"],["Panel","Plates & Panels"],["Plastic","Field & Game"],["IQ","Field & Game"],["Storage","Field & Game"],["Ball","Field & Game"],["Dart","Field & Game"],["Smart","Electronics"],["Sensor","Electronics"],["Controller","Electronics"],["Radio","Electronics"],["Robot","Electronics"],["Cable","Electronics"],["RJ","Electronics"],["Hexbug","Hexbug"]],Iy=["All","Beams","Connectors","Pins","Axles","Gears & Chain","Wheels & Tires","Plates & Panels","Electronics","Field & Game","Hexbug","Other"];async function Uy(i){const t=await fetch(i);if(!t.ok)throw new Error("Could not load "+i);const e=new Uint8Array(await t.arrayBuffer());return e[0]!==31||e[1]!==139?e.buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Ny(i=()=>{}){const t="lib/",e=async(a,l)=>{const c=await fetch(t+a);if(!c.ok)throw new Error("Could not load "+a);if(l==="json")return c.json();const u=new Uint8Array(await c.arrayBuffer());return u[0]!==31||u[1]!==139?u.buffer:new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},n=await e("library.json","json");i(.05);const s=["tri.bin.gz","tricol.bin.gz","lin.bin.gz","lincol.bin.gz"],r=[];for(let a=0;a<s.length;a++)r.push(await e(s[a])),i(.05+.95*(a+1)/s.length);Nt.tri=new Int16Array(r[0]),Nt.tricol=new Uint16Array(r[1]),Nt.lin=new Int16Array(r[2]),Nt.lincol=new Uint16Array(r[3]),Nt.colors=n.colors;const o=new Map(Ly);for(const a of n.parts)a.cat=o.get(a.name.split(" ")[0])||"Other",a.key=(a.id+" "+a.name+" "+a.cat).toLowerCase(),Nt.parts.set(a.id.toLowerCase(),a),a.hidden||Nt.list.push(a);Nt.list.sort((a,l)=>a.name.localeCompare(l.name,void 0,{numeric:!0})),Nt.ready=!0}function ni(i){const t=Nt.colors[i];return t?{hex:t.v,edge:t.e,alpha:t.a,name:t.n,finish:t.f}:{hex:"#9a9c9d",edge:"#333333",alpha:1,name:"Color "+i}}const Oy=7,hc=new Map;function Fy(i){let t=hc.get(i.id);if(t)return t;if(i.custom)return ky(i);const e=new Map,n=new Map,[s,r]=i.tri,[o,a]=i.lin;for(let l=0;l<r;l++){const c=Nt.tricol[s+l];let u=e.get(c);u||e.set(c,u=[]);const h=(s+l)*9;for(let d=0;d<9;d++)u.push(Nt.tri[h+d]/16)}for(let l=0;l<a;l++){const c=Nt.lincol[o+l];let u=n.get(c);u||n.set(c,u=[]);const h=(o+l)*6;for(let d=0;d<6;d++)u.push(Nt.lin[h+d]/16)}t={tri:[],lin:[]};for(const[l,c]of e){let u=new ge;u.setAttribute("position",new qt(c,3)),u=uf(u),t.tri.push([l,u])}for(const[l,c]of n){const u=new ge;u.setAttribute("position",new qt(c,3)),t.lin.push([l,u])}return hc.set(i.id,t),t}function ky(i){const t=new Map,e=new Map,n=(r,o,a)=>{let l=r.get(o);l||r.set(o,l=[]),l.push(...a)};for(const r of i.custom.geom)if(r.t===3)n(t,r.c,r.v);else if(r.t===4){const o=r.v;n(t,r.c,[...o.slice(0,9),...o.slice(0,3),...o.slice(6,12)])}else r.t===2&&n(e,r.c,r.v);const s={tri:[],lin:[]};for(const[r,o]of t){let a=new ge;a.setAttribute("position",new qt(o,3)),a=uf(a),s.tri.push([r,a])}for(const[r,o]of e){const a=new ge;a.setAttribute("position",new qt(o,3)),s.lin.push([r,a])}return hc.set(i.id,s),s}function Yc(i,t){const e="mpd~"+i.replace(/\.(dat|ldr)$/i,""),n=e.toLowerCase();if(Nt.parts.has(n))return Nt.parts.get(n).id;const s=[],r=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(const u of t){const h=u.trim().split(/\s+/),d=+h[0];if(d<2||d>4||h[0].length!==1)continue;const f=d===2?6:d===3?9:12,g=h.slice(2,2+f).map(Number);if(!(g.length<f||g.some(isNaN))){s.push({t:d,c:+h[1],v:g});for(let v=0;v<f;v+=3)for(let p=0;p<3;p++)r[p]=Math.min(r[p],g[v+p]),o[p]=Math.max(o[p],g[v+p])}}if(!s.length)return null;const a=i.replace(/\.(dat|ldr)$/i,""),l=Nt.customNames[a.toLowerCase()],c={id:e,name:l||"Custom: "+a,cat:l?"Field & Game":"Other",hidden:1,custom:{geom:s,text:t},min:r,max:o,key:e,game:/^game-/i.test(a)};return Nt.parts.set(n,c),e}const Yo=new Map,df=new Set;function ff(i,t){const e="s"+i+(t?"g":"");let n=Yo.get(e);if(n)return n;const s=ni(i),r=/METAL|CHROME/.test(s.finish||"")||/metal|chrome|silver|steel/i.test(s.name);return n=new Ai({color:s.hex,roughness:r?.3:.38,metalness:r?.9:0,envMapIntensity:r?1.2:.75,side:un,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),(s.alpha<1||t)&&(n.transparent=!0,n.opacity=t?Math.min(.5,s.alpha):s.alpha,n.depthWrite=!t&&s.alpha===1),Yo.set(e,n),n}function pf(i,t){const e="l"+i+(t?"g":"");let n=Yo.get(e);return n||(n=new Qi({color:i,transparent:t,opacity:t?.5:1}),n.visible=mf,df.add(n),Yo.set(e,n),n)}let mf=!1;function By(i){mf=i,df.forEach(t=>t.visible=i)}function gf(i){const t=new Vt(i);return t.multiplyScalar(.45),"#"+t.getHexString()}function Pr(i,t,{ghost:e=!1}={}){const n=Nt.parts.get(i.toLowerCase());if(!n)return null;const s=Fy(n),r=new Nn;r.matrixAutoUpdate=!1,r.userData.partId=n.id,r.userData.skin=[],(()=>{for(const[c,u]of s.tri){const h=new rt(u,ff(c===16?t:c,e));h.raycast=()=>{},h.userData.code=c,h.castShadow=h.receiveShadow=!e,r.add(h),r.userData.skin.push(h)}for(const[c,u]of s.lin){const h=new Tr(u,pf(c===24?ni(t).edge:c===16?gf(ni(t).hex):ni(c).edge,e));h.raycast=()=>{},h.userData.code=c,r.add(h),r.userData.skin.push(h)}})();const a=[0,1,2].map(c=>Math.max(n.max[c]-n.min[c],1)),l=new rt(new pe(a[0],a[1],a[2]),new Ri);if(l.material.visible=!1,l.position.set((n.min[0]+n.max[0])/2,(n.min[1]+n.max[1])/2,(n.min[2]+n.max[2])/2),l.userData.isProxy=!0,r.add(l),r.userData.proxy=l,!e){const c=new Tr(new ef(new pe(a[0]+3,a[1]+3,a[2]+3)),new Qi({color:16761856,depthTest:!1,transparent:!0}));c.position.copy(l.position),c.renderOrder=999,c.visible=!1,c.raycast=()=>{},r.add(c),r.userData.sel=c}return r.userData.ghost=e,r}function Fu(i,t){const e=i.userData.ghost;for(const n of i.userData.skin){const s=n.userData.code;n.isLineSegments?n.material=pf(s===24?ni(t).edge:s===16?gf(ni(t).hex):ni(s).edge,e):n.material=ff(s===16?t:s,e)}}function Bs(i){const t=Nt.parts.get(i.toLowerCase());return t?new Tn(new E(...t.min),new E(...t.max)):null}const mi=new At().makeRotationX(Math.PI),ku=i=>{const t=i.elements;return[t[12],t[13],t[14],t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]]},yo=i=>new At().set(i[3],i[4],i[5],i[0],i[6],i[7],i[8],i[1],i[9],i[10],i[11],i[2],0,0,0,1);let zy=1;class Vy{constructor(t){this.host=t,this.handlers={},this.parts=[],this.sel=new Set,this.byUid=new Map,this.mode="select",this.grid=8,this.rotSnap=90,this.placing=null,this.dirty=!0,this.undoStack=[],this.redoStack=[],this.clipboard=[],this.renderer=new Fc({antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.outputColorSpace=Re,t.appendChild(this.renderer.domElement),this.dom=this.renderer.domElement,this.scene=new oa,this.camera=new qe(40,1,1,2e4),this.camera.position.set(420,360,520),$c(this.renderer,this.scene),this.key=qc(this.scene),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pd,Object.assign(this.key,{castShadow:!0}),this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-3e-4,this.key.shadow.normalBias=2,this.key.shadow.radius=4,this.catcher=new rt(new Bc(3e4,64),new Ai({color:3424077,roughness:.92,metalness:0,envMapIntensity:.25})),this.catcher.rotation.x=-Math.PI/2,this.catcher.position.y=-.6,this.catcher.receiveShadow=!0,this.catcher.raycast=()=>{},this.scene.add(this.catcher),this.scene.background=vy(),this.composer=new Sy(this.renderer),this.composer.addPass(new wy(this.scene,this.camera)),this.gtao=new Pn(this.scene,this.camera,800,600),this.gtao.blendIntensity=.85,this.gtao.updateGtaoMaterial({radius:26,distanceExponent:1.6,thickness:8,distanceFallOff:1,scale:1,samples:16}),this.gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),this.composer.addPass(this.gtao),this.composer.addPass(new Py),this.realistic=localStorage.getItem("snapcadplus.quality")!=="fast",this.applyQuality(),this.root=new Nn,this.root.matrixAutoUpdate=!1,this.root.matrix.copy(mi),this.scene.add(this.root),this.gridGroup=new Nn,this.scene.add(this.gridGroup),this.buildGrid(),this.ground=new Dn(new E(0,1,0),0),this.orbit=new jx(this.camera,this.dom),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.12,this.orbit.zoomToCursor=!0,this.orbit.screenSpacePanning=!0,this.orbit.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.orbit.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.orbit.maxDistance=8e3,this.orbit.minDistance=20,this.orbit.target.set(0,20,0),this.orbit.addEventListener("change",()=>this.dirty=!0),this.pivot=new _e,this.scene.add(this.pivot),this.tc=new ay(this.camera,this.dom),this.tc.attach(this.pivot),this.tc.setSpace("world"),this.tc.setSize(.9),this.tcHelper=this.tc.getHelper(),this.scene.add(this.tcHelper),this.tcHelper.visible=!1,this.tc.enabled=!1,this.tc.addEventListener("dragging-changed",e=>{this.orbit.enabled=!e.value,e.value?this.beginGizmo():this.endGizmo()}),this.tc.addEventListener("objectChange",()=>this.gizmoChange()),this.tc.addEventListener("change",()=>this.dirty=!0),this.raycaster=new af,this.ptr=new lt,this.bindPointer(),this.bindResize(),this.setGrid(8),this.setRotSnap(90),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}on(t,e){var n;((n=this.handlers)[t]||(n[t]=[])).push(e)}emit(t,e){(this.handlers[t]||[]).forEach(n=>n(e))}buildGrid(){this.gridGroup.clear();const t=1920,e=32,n=new $x(t,t/e,4892927,8097189);n.material.transparent=!0,n.material.opacity=.35,n.material.depthWrite=!1,this.gridGroup.add(n);const s=new rt(new Ws(t,t),new Ri({color:16777215,transparent:!0,opacity:.045,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=-.2,s.raycast=()=>{},this.gridGroup.add(s)}bindResize(){const t=()=>{const e=this.host.clientWidth,n=this.host.clientHeight;!e||!n||(this.renderer.setSize(e,n,!1),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,n)),this.dom.style.width="100%",this.dom.style.height="100%",this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.dirty=!0)};new ResizeObserver(t).observe(this.host),t()}loop(){requestAnimationFrame(this.loop),this.orbit.update(),this.dirty&&(this.dirty=!1,this.draw())}setView(t){const e=this.bounds(),n=e?e.getCenter(new E):new E(0,20,0),s=Math.max(e?e.getSize(new E).length()*1.35:0,360),r={iso:[1,.85,1.25],top:[0,1,1e-4],bottom:[0,-1,1e-4],front:[0,.12,1],back:[0,.12,-1],right:[1,.12,0],left:[-1,.12,0]},o=new E(...r[t]||r.iso).normalize().multiplyScalar(s);this.orbit.target.copy(n),this.camera.position.copy(n).add(o),this.orbit.update(),this.dirty=!0}bounds(t=!1){const e=new Tn;let n=!1;for(const s of this.parts){if(t&&!this.sel.has(s.uid))continue;const r=this.worldBox(s);e.union(r),n=!0}return n?e:null}worldBox(t){return Bs(t.id).applyMatrix4(mi.clone().multiply(t.mat))}focus(){const t=this.bounds(this.sel.size>0)||this.bounds();if(!t)return this.setView("iso");const e=t.getCenter(new E),n=Math.max(t.getSize(new E).length()*1.6,160),s=this.camera.position.clone().sub(this.orbit.target).normalize();this.orbit.target.copy(e),this.camera.position.copy(e).add(s.multiplyScalar(n)),this.dirty=!0}setEdges(t){By(t),this.dirty=!0}setGrid(t){this.grid=t,this.tc.setTranslationSnap(t),this.emit("settings")}setRotSnap(t){this.rotSnap=t,this.tc.setRotationSnap(Si.degToRad(t)),this.emit("settings")}setMode(t){this.mode=t,this.cancelPlacing(),this.tc.setMode(t==="rotate"?"rotate":t==="resize"?"scale":"translate"),this.updateGizmo(),this.emit("mode",t)}draw(){this.root.updateMatrixWorld(!0),this.boundsDirty&&performance.now()-(this.lastFit||0)>250&&(this.fitShadow(),this.lastFit=performance.now()),this.realistic?this.composer.render():this.renderer.render(this.scene,this.camera)}fitShadow(){this.boundsDirty=!1;const t=this.bounds();if(!t)return;const e=t.getCenter(new E),n=Math.max(t.getSize(new E).length()/2,200),s=new E(.42,.9,.52).normalize();this.key.position.copy(e).addScaledVector(s,n*3),this.key.target.position.copy(e),this.key.target.updateMatrixWorld();const r=this.key.shadow.camera;Object.assign(r,{left:-n,right:n,top:n,bottom:-n,near:n*.5,far:n*6}),r.updateProjectionMatrix(),this.key.shadow.normalBias=Math.max(1.5,n/400),this.catcher.position.y=Math.min(t.min.y,0)-.6,this.scene.fog=this.cinema?new Xo(1120546,n*3.2,n*11):new Xo(1845043,n*6,n*16)}setCinema(t){this.cinema=!!t,this.gridGroup.visible=!t,this.gradBg??(this.gradBg=this.scene.background),this.scene.background=t?new Vt(1120546):this.gradBg,this.catcher.material.color.set(t?3885145:3424077),this.boundsDirty=!0,this.dirty=!0}setRealistic(t){this.realistic=t,localStorage.setItem("snapcadplus.quality",t?"high":"fast"),this.applyQuality()}applyQuality(){this.renderer.shadowMap.enabled=this.realistic,this.key.castShadow=this.realistic,this.scene.traverse(t=>{t.material&&t.material.needsUpdate!==void 0&&t.isMesh&&(t.material.needsUpdate=!0)}),this.boundsDirty=!0,this.dirty=!0}screenshot(){return this.draw(),this.dom.toDataURL("image/png")}addPart(t,e,n,{silent:s=!1}={}){const r=Pr(t,e);if(!r)return null;const o={uid:zy++,id:Nt.parts.get(t.toLowerCase()).id,color:e,mat:n.clone(),obj:r};return r.matrix.copy(o.mat),r.userData.uid=o.uid,r.userData.proxy.userData.uid=o.uid,this.root.add(r),this.parts.push(o),this.byUid.set(o.uid,o),this.boundsDirty=!0,s||(this.dirty=!0,this.emit("change")),o}removeParts(t){const e=new Set(t);this.boundsDirty=!0,this.parts=this.parts.filter(n=>e.has(n.uid)?(this.root.remove(n.obj),this.byUid.delete(n.uid),this.sel.delete(n.uid),!1):!0),this.dirty=!0}applyMat(t){t.obj.matrix.copy(t.mat),t.obj.matrixWorldNeedsUpdate=!0,this.boundsDirty=!0}animFrame(t){t.forEach((e,n)=>{const s=this.parts[n];s&&(s.mat.copy(yo(e.m)),s.obj.matrix.copy(s.mat),s.obj.matrixWorldNeedsUpdate=!0,s.obj.visible=e.visible)}),performance.now()-(this.lastAnimFit||0)>400&&(this.boundsDirty=!0,this.lastAnimFit=performance.now()),this.dirty=!0}clear(){this.removeParts(this.parts.map(t=>t.uid))}toData(){return this.parts.map(t=>({id:t.id,color:t.color,m:ku(t.mat)}))}loadData(t,{fit:e=!0}={}){this.clear(),this.cancelPlacing();for(const n of t)this.addPart(n.id,n.color,yo(n.m),{silent:!0});this.select([]),this.undoStack=[],this.redoStack=[],this.dirty=!0,this.emit("change"),this.emit("history"),e&&this.setView("iso")}busy(){return!!(this.gBase||this.dragging)}applyRemote(t){if(this.busy()){this.pendingRemote=t;return}const e=[...this.sel].map(n=>this.parts.findIndex(s=>s.uid===n)).filter(n=>n>=0);this.removeParts(this.parts.map(n=>n.uid));for(const n of t)this.addPart(n.id,n.color,yo(n.m),{silent:!0});this.select(e.filter(n=>n<this.parts.length).map(n=>this.parts[n].uid),!0),this.applyRemoteSel(),this.updateGizmo(),this.dirty=!0,this.emit("remote")}flushPending(){const t=this.pendingRemote;t&&(this.pendingRemote=null,this.parts.forEach((e,n)=>{this.sel.has(e.uid)&&t[n]&&t[n].id===e.id&&(t[n].m=ku(e.mat))}),this.applyRemote(t))}setRemoteSel(t){this.remoteSel=t,this.applyRemoteSel()}applyRemoteSel(){const t=new Map;for(const{idx:e,color:n}of this.remoteSel||[])for(const s of e)t.has(s)||t.set(s,n);this.parts.forEach((e,n)=>{const s=t.get(n);let r=e.obj.userData.rsel;if(s&&!r){const o=e.obj.userData.sel;r=new Tr(o.geometry,new Qi({color:s,depthTest:!1,transparent:!0})),r.position.copy(o.position),r.scale.setScalar(1.03),r.renderOrder=998,r.raycast=()=>{},e.obj.add(r),e.obj.userData.rsel=r}r&&(r.visible=!!s&&!this.sel.has(e.uid),s&&r.material.color.set(s))}),this.dirty=!0}snapshot(){return JSON.stringify(this.toData())}pushUndo(){this.undoStack.push(this.snapshot()),this.undoStack.length>120&&this.undoStack.shift(),this.redoStack=[],this.emit("history")}restore(t){const e=[...this.sel].map(n=>this.parts.findIndex(s=>s.uid===n));this.clear();for(const n of JSON.parse(t))this.addPart(n.id,n.color,yo(n.m),{silent:!0});this.select(e.filter(n=>n>=0&&n<this.parts.length).map(n=>this.parts[n].uid),!0),this.dirty=!0,this.emit("change"),this.emit("history")}undo(){this.undoStack.length&&(this.redoStack.push(this.snapshot()),this.restore(this.undoStack.pop()))}redo(){this.redoStack.length&&(this.undoStack.push(this.snapshot()),this.restore(this.redoStack.pop()))}select(t,e=!1){this.sel=new Set(t);for(const n of this.parts)n.obj.userData.sel.visible=this.sel.has(n.uid);this.remoteSel&&this.applyRemoteSel(),this.updateGizmo(),this.dirty=!0,e||this.emit("selection")}selected(){return this.parts.filter(t=>this.sel.has(t.uid))}primary(){return this.selected()[0]||null}updateGizmo(){const t=this.primary(),e=!!t&&(this.mode==="move"||this.mode==="rotate"||this.mode==="resize")&&!this.placing;if(this.tcHelper.visible=e,this.tc.enabled=e,t){const n=new E().setFromMatrixPosition(mi.clone().multiply(t.mat));this.pivot.position.copy(n),this.pivot.quaternion.identity(),this.pivot.scale.set(1,1,1),this.pivot.updateMatrix()}this.dirty=!0}transformSel(t,e){for(const n of this.selected()){const s=e?e.get(n.uid):n.mat.clone();n.mat.copy(t).multiply(s),this.applyMat(n)}this.dirty=!0}aboutPrimary(t){const e=this.primary(),n=new E().setFromMatrixPosition(e.mat);return new At().makeTranslation(n.x,n.y,n.z).multiply(t).multiply(new At().makeTranslation(-n.x,-n.y,-n.z))}rotateSel(t,e){if(this.placing)return this.rotatePlacing(t,e);if(!this.sel.size)return;this.pushUndo();const n=new At().makeRotationAxis(t==="y"?new E(0,1,0):t==="x"?new E(1,0,0):new E(0,0,1),Si.degToRad(e));this.transformSel(this.aboutPrimary(n)),this.updateGizmo(),this.emit("change"),this.emit("selection")}scaleSel(t){if(!this.sel.size)return;const e=this.bounds(!0);if(!e)return;this.pushUndo();const n=e.getCenter(new E),s=new E(n.x,-e.min.y,-n.z),r=new At().makeTranslation(s.x,s.y,s.z).multiply(new At().makeScale(t,t,t)).multiply(new At().makeTranslation(-s.x,-s.y,-s.z));this.transformSel(r),this.updateGizmo(),this.emit("change"),this.emit("selection")}resetSizeSel(){const t=this.selected().filter(e=>Math.abs(this.sizeOf(e)-1)>1e-4||this.isStretched(e));if(t.length){this.pushUndo();for(const e of t){const n=new E,s=new Ee,r=new E;e.mat.decompose(n,s,r);const o=Math.sign(r.x*r.y*r.z)||1;e.mat.compose(n,s,new E(o,1,1)),this.applyMat(e)}this.dirty=!0,this.updateGizmo(),this.emit("change"),this.emit("selection")}}sizeOf(t){const e=t.mat.elements;return Math.cbrt(Math.abs(new kt().setFromMatrix4(t.mat).determinant()))||(e[0],1)}isStretched(t){const e=new E;t.mat.decompose(new E,new Ee,e);const n=[Math.abs(e.x),Math.abs(e.y),Math.abs(e.z)];return Math.max(...n)-Math.min(...n)>.001}nudge(t,e,n){this.sel.size&&(this.pushUndo(),this.transformSel(new At().makeTranslation(t,-e,-n)),this.updateGizmo(),this.emit("change"))}deleteSel(){this.sel.size&&(this.pushUndo(),this.removeParts([...this.sel]),this.updateGizmo(),this.emit("change"),this.emit("selection"))}duplicateSel(t=!0){const e=this.selected();if(!e.length)return;this.pushUndo();const n=e.map(s=>this.addPart(s.id,s.color,new At().makeTranslation(t?this.grid*4:0,0,t?this.grid*4:0).multiply(s.mat),{silent:!0}));this.select(n.map(s=>s.uid)),this.emit("change")}copy(){this.clipboard=this.selected().map(t=>({id:t.id,color:t.color,m:t.mat.clone()}))}paste(){if(!this.clipboard.length)return;this.pushUndo();const t=new At().makeTranslation(this.grid*4,0,this.grid*4),e=this.clipboard.map(n=>this.addPart(n.id,n.color,t.clone().multiply(n.m),{silent:!0}));this.clipboard=this.clipboard.map(n=>({...n,m:t.clone().multiply(n.m)})),this.select(e.map(n=>n.uid)),this.emit("change")}setColor(t){if(this.placing){this.placing.color=t,Fu(this.placing.ghost,t),this.dirty=!0,this.emit("placing");return}if(!this.sel.size){this.defaultColor=t;return}this.pushUndo();for(const e of this.selected())e.color=t,Fu(e.obj,t);this.dirty=!0,this.emit("change"),this.emit("selection")}selectAll(){this.select(this.parts.map(t=>t.uid))}startPlacing(t,e){this.cancelPlacing(),this.select([]);const n=Pr(t,e,{ghost:!0});n&&(n.visible=!1,n.userData.proxy.visible=!1,this.root.add(n),this.placing={id:t,color:e,ghost:n,rot:new At,mat:null},this.tcHelper.visible=!1,this.tc.enabled=!1,this.dom.style.cursor="copy",this.emit("placing"),this.dirty=!0)}cancelPlacing(){this.placing&&(this.root.remove(this.placing.ghost),this.placing=null,this.dom.style.cursor="",this.emit("placing"),this.updateGizmo(),this.dirty=!0)}rotatePlacing(t,e){const n=t==="y"?new E(0,1,0):t==="x"?new E(1,0,0):new E(0,0,1);this.placing.rot.premultiply(new At().makeRotationAxis(n,Si.degToRad(e))),this.lastPtr&&this.updateGhost(this.lastPtr.x,this.lastPtr.y)}snapv(t){return Math.round(t/this.grid)*this.grid}updateGhost(t,e){const n=this.placing;if(!n)return;const s=this.pickPoint(t,e);if(!s){n.ghost.visible=!1,this.dirty=!0;return}const r=Bs(n.id).applyMatrix4(mi.clone().multiply(n.rot)),o=this.snapv(s.point.x),a=this.snapv(s.point.z),l=s.onPart?Math.round(s.point.y*2)/2:0,u=new E(o,l-r.min.y,a).clone().applyMatrix4(mi);n.mat=new At().makeTranslation(u.x,u.y,u.z).multiply(n.rot),n.ghost.matrix.copy(n.mat),n.ghost.matrixWorldNeedsUpdate=!0,n.ghost.visible=!0,this.dirty=!0}placeNow(){const t=this.placing;!t||!t.mat||!t.ghost.visible||(this.pushUndo(),this.addPart(t.id,t.color,t.mat))}setRay(t,e){const n=this.dom.getBoundingClientRect();this.ptr.set((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.ptr,this.camera)}pickPart(t,e){this.setRay(t,e),this.root.updateMatrixWorld(!0);const n=this.raycaster.intersectObjects(this.parts.map(s=>s.obj.userData.proxy),!1);return n.length?this.byUid.get(n[0].object.userData.uid):null}pickPoint(t,e){this.setRay(t,e),this.root.updateMatrixWorld(!0);const n=this.raycaster.intersectObjects(this.parts.map(r=>r.obj.userData.proxy),!1);if(n.length)return{point:n[0].point,onPart:!0};const s=new E;return this.raycaster.ray.intersectPlane(this.ground,s)?{point:s,onPart:!1}:null}beginGizmo(){this.pushUndo(),this.pivot.updateMatrix(),this.gP0=this.pivot.matrix.clone(),this.gBase=new Map(this.selected().map(t=>[t.uid,t.mat.clone()]))}gizmoChange(){if(!this.gBase)return;this.pivot.updateMatrix();const t=this.pivot.matrix.clone().multiply(this.gP0.clone().invert()),e=mi.clone().multiply(t).multiply(mi);this.transformSel(e,this.gBase)}endGizmo(){this.gBase=null,this.flushPending(),this.updateGizmo(),this.emit("change"),this.emit("selection")}bindPointer(){const t=this.dom;let e=null;t.addEventListener("pointerdown",n=>{if(n.button!==0){n.button===2&&(this.rightDown={x:n.clientX,y:n.clientY});return}if(this.tc.dragging||this.tc.enabled&&this.tc.axis||(e={x:n.clientX,y:n.clientY,moved:!1,drag:null,shift:n.shiftKey,hit:null},this.placing))return;const s=this.pickPart(n.clientX,n.clientY);if(e.hit=s,s){if(this.orbit.enabled=!1,!this.sel.has(s.uid)&&!n.shiftKey)this.select([s.uid]);else if(n.shiftKey){const r=new Set(this.sel);r.has(s.uid)?r.delete(s.uid):r.add(s.uid),this.select([...r]),e.toggled=!0}e.canDrag=this.sel.has(s.uid)}},!0),window.addEventListener("pointermove",n=>{if(this.lastPtr={x:n.clientX,y:n.clientY},this.placing&&n.target===t&&!(n.buttons&1)&&this.updateGhost(n.clientX,n.clientY),!e){!this.placing&&n.target===t&&!n.buttons&&(t.style.cursor=this.pickPart(n.clientX,n.clientY)?"pointer":"");return}const s=n.clientX-e.x,r=n.clientY-e.y;!e.moved&&Math.hypot(s,r)>4&&(e.moved=!0),e.moved&&e.hit&&e.canDrag&&!this.placing&&this.dragSel(n,e)}),window.addEventListener("pointerup",n=>{if(n.button===2&&this.rightDown){const r=Math.hypot(n.clientX-this.rightDown.x,n.clientY-this.rightDown.y);this.rightDown=null,r<5&&this.placing&&n.target===t&&this.cancelPlacing()}if(n.button!==0||!e)return;const s=e;if(e=null,this.orbit.enabled=!this.tc.dragging,s.drag){this.dragging=!1,this.flushPending(),this.emit("change"),this.emit("selection"),this.updateGizmo();return}s.moved||(this.placing?(this.updateGhost(n.clientX,n.clientY),this.placeNow()):!s.hit&&!s.shift&&this.select([]))}),t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("dblclick",n=>{!this.placing&&this.pickPart(n.clientX,n.clientY)&&this.focus()})}dragSel(t,e){const n=this.primary();if(!n)return;if(!e.drag){this.pushUndo();const h=new E().setFromMatrixPosition(mi.clone().multiply(n.mat)),d=t.shiftKey,f=d?this.camera.getWorldDirection(new E).setY(0).normalize().negate():new E(0,1,0),g=new Dn().setFromNormalAndCoplanarPoint(f,h);this.setRay(e.x,e.y);const v=new E;if(!this.raycaster.ray.intersectPlane(g,v))return;e.drag={plane:g,start:v,o:h,vertical:d,base:new Map(this.selected().map(p=>[p.uid,p.mat.clone()]))},this.dragging=!0}const s=e.drag;s.vertical,t.shiftKey,this.setRay(t.clientX,t.clientY);const r=new E;if(!this.raycaster.ray.intersectPlane(s.plane,r))return;const o=r.sub(s.start),a=s.o.clone().add(o),c=(s.vertical?new E(s.o.x,this.snapv(a.y),s.o.z):new E(this.snapv(a.x),s.o.y,this.snapv(a.z))).sub(s.o),u=new At().makeTranslation(c.x,-c.y,-c.z);this.transformSel(u,s.base),this.dom.style.cursor="grabbing"}}const Gy=[0,0,0,1,0,0,0,1,0,0,0,1];function Hy(i,t,e,n){return[i[3]*t+i[4]*e+i[5]*n+i[0],i[6]*t+i[7]*e+i[8]*n+i[1],i[9]*t+i[10]*e+i[11]*n+i[2]]}function Wy(i,t){const e=[i[3],i[4],i[5],i[6],i[7],i[8],i[9],i[10],i[11]],n=[t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11]],s=[];for(let o=0;o<3;o++)for(let a=0;a<3;a++)s.push(e[o*3]*n[a]+e[o*3+1]*n[3+a]+e[o*3+2]*n[6+a]);const r=Hy(i,t[0],t[1],t[2]);return[r[0],r[1],r[2],...s]}function Dr(i,{main:t}={}){const e=new Map;let n=null,s=null;const r=i.split(/\r?\n/);if(!r.some(h=>/^0\s+FILE\s/i.test(h)))e.set("main",r),n="main";else for(const h of r){const d=h.match(/^0\s+FILE\s+(.+?)\s*$/i);d?(s=d[1].toLowerCase(),e.set(s,[]),n||(n=s)):s&&e.get(s).push(h)}const o=[],a=new Set,l=new Map,c=h=>(l.has(h)||l.set(h,e.get(h).some(d=>/^\s*[234]\s/.test(d))),l.get(h)),u=(h,d,f,g)=>{if(g>20)return;const v=e.get(h);if(v)for(const p of v){const m=p.trim().split(/\s+/);if(m[0]!=="1"||m.length<15)continue;const y=+m[1],x=m.slice(2,14).map(Number),_=m.slice(14).join(" ").replace(/\\/g,"/").toLowerCase(),C=y===16?f:y,T=Wy(d,x);if(e.has(_)){if(c(_)){const b=Yc(_,e.get(_));b&&o.push({id:b,color:C===16?7:C,m:T})}u(_,T,C,g+1);continue}const A=_.replace(/\.dat$/,""),P=/^game-.*\.ldr$/.test(_)&&Nt.parts.get("mpd~"+_.replace(/\.ldr$/,""));if(P){o.push({id:P.id,color:C===16?7:C,m:T});continue}Nt.parts.has(A)?o.push({id:Nt.parts.get(A).id,color:C===16?7:C,m:T}):a.add(A)}};return t&&e.has(t.toLowerCase())&&(n=t.toLowerCase()),n&&u(n,Gy,16,0),{parts:o,missing:[...a]}}const Xy=i=>{const t=Math.round(i*1e4)/1e4;return Object.is(t,-0)?0:t};function uc(i,t="SnapCAD+ model"){const e=t.replace(/\s+/g,"_")+".ldr",n=[`0 ${t}`,`0 Name: ${e}`,"0 Author: SnapCAD+","0 !LDRAW_ORG Unofficial_Model",""],s=l=>{const c=Nt.parts.get(l.id.toLowerCase());return c&&c.custom?c.id.slice(4)+".ldr":l.id+".dat"},r=i.map(l=>`1 ${l.color} ${l.m.map(Xy).join(" ")} ${s(l)}`),o=[...new Set(i.map(l=>Nt.parts.get(l.id.toLowerCase())).filter(l=>l&&l.custom&&!l.game))];if(!o.length)return[...n,...r].join(`
`)+`
`;const a=[`0 FILE ${e}`,...n,...r,""];for(const l of o)a.push(`0 FILE ${l.id.slice(4)}.ldr`,...l.custom.text.filter(c=>!/^\s*1\s/.test(c)),"");return a.join(`
`)+`
`}const mn=64,gi=768,vf=-32,Rs=i=>Math.round(i*100)/100;class Ue{constructor(){this.l=[]}v(t,e,n){return`${Rs(t*mn)} ${Rs(-e*mn)} ${Rs(n*mn)}`}tri(t,e,n,s){this.l.push(`3 ${t} ${this.v(...e)} ${this.v(...n)} ${this.v(...s)}`)}quad(t,e,n,s,r){this.l.push(`4 ${t} ${this.v(...e)} ${this.v(...n)} ${this.v(...s)} ${this.v(...r)}`)}edge(t,e,n=24){this.l.push(`2 ${n} ${this.v(...t)} ${this.v(...e)}`)}prism(t,e,n,s,r=s,o=!0){const a=e+n,l=t.length;for(let c=1;c<l-1;c++)this.tri(r,[t[0][0],a,t[0][1]],[t[c][0],a,t[c][1]],[t[c+1][0],a,t[c+1][1]]),this.tri(s,[t[0][0],e,t[0][1]],[t[c+1][0],e,t[c+1][1]],[t[c][0],e,t[c][1]]);for(let c=0;c<l;c++){const u=t[c],h=t[(c+1)%l];this.quad(s,[u[0],e,u[1]],[h[0],e,h[1]],[h[0],a,h[1]],[u[0],a,u[1]]),o&&(this.edge([u[0],a,u[1]],[h[0],a,h[1]]),this.edge([u[0],e,u[1]],[h[0],e,h[1]]))}return this}box(t,e,n,s,r,o,a,l=a){return this.prism([[t,e],[n,e],[n,s],[t,s]],r,o,a,l)}cyl(t,e,n,s,r,o,a=o,l=32){return this.prism(zu(t,e,n,l),s,r,o,a,!1)}bar(t,e,n,s,r,o,a,l){const c=n-t,u=s-e,h=Math.hypot(c,u),d=-u/h*r/2,f=c/h*r/2;return this.prism([[t+d,e+f],[n+d,s+f],[n-d,s-f],[t-d,e-f]],o,a,l)}lathe(t,e,{cx:n=0,cz:s=0,seg:r=36,colors:o=null}={}){for(let a=0;a<t.length-1;a++){const[l,c]=t[a],[u,h]=t[a+1],d=o?o[a]??e:e;for(let f=0;f<r;f++){const g=f/r*Math.PI*2,v=(f+1)/r*Math.PI*2,p=(m,y,x)=>[n+m*Math.cos(x),y,s+m*Math.sin(x)];l===0?this.tri(d,p(0,c,0),p(u,h,v),p(u,h,g)):u===0?this.tri(d,p(l,c,g),p(l,c,v),p(0,h,0)):this.quad(d,p(l,c,g),p(l,c,v),p(u,h,v),p(u,h,g))}Math.abs(u-l)>.05&&Math.abs(h-c)<.02}return this}tube(t,e,n,s,r=18,o=!0){const a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=Math.hypot(...a),c=a.map(p=>p/l),u=Math.abs(c[1])>.9?[1,0,0]:[0,1,0],h=$y(Bu(c,u)),d=Bu(c,h),f=p=>Array.from({length:r},(m,y)=>{const x=y/r*Math.PI*2,_=Math.cos(x)*n,C=Math.sin(x)*n;return[p[0]+h[0]*_+d[0]*C,p[1]+h[1]*_+d[1]*C,p[2]+h[2]*_+d[2]*C]}),g=f(t),v=f(e);for(let p=0;p<r;p++){const m=(p+1)%r;this.quad(s,g[p],g[m],v[m],v[p]),o&&(this.tri(s,t,g[m],g[p]),this.tri(s,e,v[p],v[m]))}return this}pillow(t,e,n,s,r=26,o=20){const a=(l,c,u)=>{const h=-1+2*l/r,d=-1+2*c/o,f=Math.pow(Math.max(0,(1-Math.pow(Math.abs(h),5))*(1-Math.pow(Math.abs(d),5))),.42);return[h*t/2*(1-.06*(1-f)),n/2+u*f*n/2,d*e/2*(1-.06*(1-f))]};for(const l of[1,-1])for(let c=0;c<r;c++)for(let u=0;u<o;u++){const h=[a(c,u,l),a(c+1,u,l),a(c+1,u+1,l),a(c,u+1,l)];l<0&&h.reverse(),this.quad(s,...h)}for(let l=0;l<r;l++)this.edge(a(l,0,1),a(l+1,0,1)),this.edge(a(l,o,1),a(l+1,o,1));for(let l=0;l<o;l++)this.edge(a(0,l,1),a(0,l+1,1)),this.edge(a(r,l,1),a(r,l+1,1));return this}holey(t,e,n,s,r,o=r){const a=e.map(([f,g,v])=>zu(f,g,v,24).reverse()),l=t.map(([f,g])=>new lt(f,g)),c=a.map(f=>f.map(([g,v])=>new lt(g,v))),u=Vc.triangulateShape(l,c),h=[...t,...a.flat()];for(const[f,g,v]of u){const p=h[f],m=h[g],y=h[v];this.tri(o,[p[0],n+s,p[1]],[m[0],n+s,m[1]],[y[0],n+s,y[1]]),this.tri(r,[p[0],n,p[1]],[y[0],n,y[1]],[m[0],n,m[1]])}const d=f=>{for(let g=0;g<f.length;g++){const v=f[g],p=f[(g+1)%f.length];this.quad(r,[v[0],n,v[1]],[p[0],n,p[1]],[p[0],n+s,p[1]],[v[0],n+s,v[1]]),this.edge([v[0],n+s,v[1]],[p[0],n+s,p[1]])}};return d(t),a.forEach(d),this}text(t,e,n,s,r,o){const a={L:[[0,0,0,2],[0,0,1,0]],1:[[.5,0,.5,2]],2:[[0,2,1,2],[1,2,1,1],[1,1,0,1],[0,1,0,0],[0,0,1,0]],3:[[0,2,1,2],[1,2,1,0],[0,1,1,1],[0,0,1,0]],4:[[0,2,0,1],[0,1,1,1],[1,2,1,0]]};let l=e;for(const c of t){for(const[u,h,d,f]of a[c]||[])this.bar(l+u*r,n+h*r,l+d*r,n+f*r,r*.32,s,.03,o);l+=r*1.6}return this}}const Bu=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],$y=i=>{const t=Math.hypot(...i);return i.map(e=>e/t)},zu=(i,t,e,n)=>Array.from({length:n},(s,r)=>{const o=r/n*Math.PI*2;return[i+e*Math.cos(o),t+e*Math.sin(o)]}),Vu=(i,t,e,n)=>{const s=e/2,r=s-n;return[[i-r,t-s],[i+r,t-s],[i+s,t-r],[i+s,t+r],[i+r,t+s],[i-r,t+s],[i-s,t+r],[i-s,t-r]]},qy=(i,t,e,n=6)=>{const s=[],r=[[i/2-e,t/2-e,0],[-3.5,t/2-e,90],[-3.5,-.050000000000000044,180],[i/2-e,-.050000000000000044,270]];for(const[o,a,l]of r)for(let c=0;c<=n;c++){const u=(l+90*c/n)*Math.PI/180;s.push([o+e*Math.cos(u),a+e*Math.sin(u)])}return s},ye=0,fn=72,Sn=14,nl=15,Fo=151;function jy(){const i=new Ue,t=[[20.5,0,2.5],[14.5,2.5,2.5],[8.5,5,3]];for(const[e,n,s]of t){i.box(0,0,e,e,n,s-.12,16,fn).box(0,0,e,e,n+s-.12,.12,fn,fn),i.box(e-.45,0,e,e,n+s,.04,Sn).box(0,e-.45,e-.45,e,n+s,.04,Sn);for(let r=1;r<4;r++)i.box(e*r/4-.05,e-.02,e*r/4+.05,e+.02,n+.3,s-.6,ye)}return i.text("L1",16.2,19,2.5,.75,nl).text("L2",10.4,13,5,.75,nl).text("L3",4.6,7,8,.75,nl),i.lathe([[3.1,8],[3.1,9.6],[2.8,10],[0,10]],Sn,{cx:3.6,cz:3.6,seg:8}),i.cyl(3.6,3.6,1.4,10,.03,ye,ye,24),i}function Yy(){const i=new Ue;i.lathe([[0,0],[3.6,0],[3.6,.25],[3.1,.55],[1.2,.7],[.9,.9],[0,.9]],ye),i.lathe([[.75,.9],[.75,21.8],[.95,22],[.95,22.5]],Sn,{seg:24});const t=Vu(0,0,7,2.25);i.prism(t,22.5,.15,ye,ye,!1);for(let e=0;e<8;e++){const n=t[e],s=t[(e+1)%8];for(let r=0;r<4;r++){const o=r/4,a=(r+1)/4,l=[n[0]+(s[0]-n[0])*o,n[1]+(s[1]-n[1])*o],c=[n[0]+(s[0]-n[0])*a,n[1]+(s[1]-n[1])*a];i.quad((e*4+r)%2?ye:Sn,[l[0],22.65,l[1]],[c[0],22.65,c[1]],[c[0],24,c[1]],[l[0],24,l[1]])}}return i.prism(Vu(0,0,6.6,2.1),23.7,.08,fn,fn),i.text("L4",-.9,.6,23.78,.6,Sn),i}function Zy(){const i=new Ue;return i.lathe([[0,0],[3.6,0],[3.6,.25],[3.1,.55],[1.2,.7],[.9,.9],[0,.9]],ye),i.lathe([[.75,.9],[.75,6.6],[.9,6.8],[0,7.05]],Sn,{seg:24}),i}function Qy(){const i=new Ue;i.box(-13.25,-.4,13.25,.4,.2,5.8,Sn).box(-13.25,-.55,13.25,.55,6,.35,ye).box(-13.25,-.55,13.25,.55,0,.25,ye);for(const t of[-13.25,0,13.25])i.box(t-.35,-.6,t+.35,.6,0,6.35,ye);for(const t of[-1,1]){const e=t*.42;i.quad(ye,[-1.7,1.6,e],[1.7,1.6,e],[0,4.6,e],[0,4.6,e]),i.quad(Sn,[-1.25,1.85,e*1.05],[1.25,1.85,e*1.05],[0,4,e*1.05],[0,4,e*1.05])}return i}function Ky(){const i=new Ue;for(let t=-5.5;t<=5.5;t+=5.5)i.box(t-.5,-.5,t+.5,.5,0,.75,ye);return i.tube([-6,1.17,0],[6,1.17,0],.42,Sn,20),i}function Jy(){const i=new Ue;i.lathe([[.95,1.05],[.95,.05],[1.05,0],[1.25,0],[1.3,.06],[1.3,1.25],[1.48,1.32],[1.48,1.5],[1.3,1.56],[.9,1.6],[.86,2.05],[0,2.05]],16,{seg:40}),i.lathe([[0,1.05],[.95,1.05]].reverse(),16,{seg:40});for(let t=0;t<12;t++){const e=t/12*Math.PI*2,n=Math.cos(e)*1.3,s=Math.sin(e)*1.3;i.box(n-.05,s-.05,n+.05,s+.05,.15,1,16)}for(const t of[-1,1]){const e=n=>{const s=[];for(let r=0;r<=16;r++){const o=-Math.PI/2+Math.PI*r/16;s.push([t*Math.max(.12,n*Math.cos(o)),n*Math.sin(o)])}return t>0?s:s.reverse()};i.prism(e(.6),2.05,.5,16,16,!1).prism(e(.72),2.55,.18,16,16,!1).prism(e(.5),2.73,.14,16,16,!1)}return i}function tM(){const i=new Ue;i.holey(qy(9.6,2.7,1.3,8),[[-3.2,0,.82],[0,0,.82],[3.2,0,.82]],0,.9,16);for(const t of[-1.6,1.6])i.box(t-.12,-1.36,t+.12,1.36,.2,.5,16);return i}function eM(){return new Ue().lathe([[0,0],[2.3,0],[2.3,.3],[1.8,.45],[1,.5],[.95,.6],[.95,2],[1.05,2.05],[1.05,2.2],[0,2.2]],ye,{colors:[ye,ye,ye,ye,ye,fn,fn,fn,fn]})}function nM(){const i=new Ue,t=1.2,e=.42,n=[[-3.2,-3.2],[3.2,-3.2],[3.2,3.2],[-3.2,3.2]];for(let s=0;s<4;s++){const r=n[s],o=n[(s+1)%4];i.tube([r[0],t,r[1]],[o[0],t,o[1]],e,Fo,16,!1)}for(const[s,r]of n)i.box(s-.6,r-.6,s+.6,r+.6,0,t+.55,16,ye);return i}function iM(){const i=new Ue,t=1.3,e=.42,n=[.8,.8],s=[11.2,.8],r=[.8,11.2];i.tube([n[0],t,n[1]],[s[0],t,s[1]],e,Fo,16,!1).tube([s[0],t,s[1]],[r[0],t,r[1]],e,Fo,16,!1).tube([r[0],t,r[1]],[n[0],t,n[1]],e,Fo,16,!1);for(const[o,a]of[n,s,r])i.box(o-.75,a-.75,o+.75,a+.75,0,t+.6,16,ye);return i.box(0,0,3.4,3.4,0,.12,16,16),i}function sM(){const i=new Ue;i.box(-8,-8,8,8,0,.15,Sn,191);for(const[t,e,n,s]of[[-7.3,-7.3,7.3,-6.9],[-7.3,6.9,7.3,7.3],[-7.3,-6.9,-6.9,6.9],[6.9,-6.9,7.3,6.9]])i.box(t,e,n,s,.15,.02,fn);for(const[t,e]of[[-5.5,-5.5],[5.5,-5.5],[5.5,5.5],[-5.5,5.5]])i.cyl(t,e,.9,.15,.02,25,25,24);return i}const _f={"game-lu-beanbag":()=>new Ue().pillow(4,3,.8,16),"game-lu-beanbag-y":()=>new Ue().pillow(4,3,.8,16),"game-lu-pyramid":jy,"game-lu-l4":Yy,"game-lu-post":Zy,"game-lu-wall":Qy,"game-lu-barrier":Ky,"game-lu-floorgoal":()=>new Ue().box(-18,-3,18,3,0,.15,16),"game-lu-loadzone":()=>new Ue().box(-8,-3,8,3,0,.15,16),"game-mm-pin":Jy,"game-mm-beam":tM,"game-mm-floorgoal":sM,"game-mm-standoff":eM,"game-mm-squaregoal":nM,"game-mm-trigoal":iM,"game-mm-support":()=>new Ue().box(-1,-1,1,1,0,.9,ye,fn).lathe([[.95,.9],[.95,1.2],[.7,1.2]],fn),"game-mm-loadzone":()=>new Ue().box(-3,-.25,3,.25,0,.5,16)},Gu={"game-prop-airpods":"AirPods case","game-prop-airpods-base":"AirPods case (base)","game-prop-airpods-lid":"AirPods case lid","game-prop-airpod":"AirPod","game-prop-head":"Mannequin head","game-lu-beanbag":"Level Up Bean Bag","game-lu-beanbag-y":"Level Up Bean Bag (yellow)","game-lu-pyramid":"Level Up Pyramid Goal","game-lu-l4":"Level Up L4 Goal","game-lu-post":"Level Up Barrier Post","game-lu-wall":"Level Up Wall Structure","game-lu-barrier":"Level Up Floor Barrier","game-lu-floorgoal":"Level Up Floor Goal","game-lu-loadzone":"Level Up Load Zone","game-mm-pin":"Mix & Match Pin","game-mm-beam":"Mix & Match Beam","game-mm-floorgoal":"Mix & Match Floor Goal","game-mm-standoff":"Mix & Match Standoff Goal","game-mm-squaregoal":"Mix & Match Square Goal","game-mm-trigoal":"Mix & Match Triangle Goal","game-mm-support":"Mix & Match Starting Pin Support","game-mm-loadzone":"Mix & Match Load Zone"};for(const i in Gu)Nt.customNames[i]=Gu[i];function wi(i){const t=("mpd~"+i).toLowerCase();return Nt.parts.has(t)||Yc(i+".ldr",_f[i]().l),Nt.parts.get(t).id}const rM={0:[1,0,0,0,1,0,0,0,1],90:[0,0,1,0,1,0,-1,0,0],180:[-1,0,0,0,1,0,0,0,-1],270:[0,0,-1,0,1,0,1,0,0]},Ve=(i,t,e,n,s,r=0)=>({id:i,color:t,m:[Rs(e),Rs(n),Rs(s),...rM[r]]});function Zc(i=8,t=6){const e=[],n=i*gi/2,s=t*gi/2;for(let r=0;r<i;r++)for(let o=0;o<t;o++)e.push(Ve("228-2550-100",151,-n+(r+.5)*gi,0,-s+(o+.5)*gi));for(let r=1;r<i;r++)e.push(Ve("228-2550-003",151,-n+r*gi,0,s,0)),e.push(Ve("228-2550-003",151,-n+r*gi,0,-s,180));for(let r=1;r<t;r++)e.push(Ve("228-2550-003",151,-n,0,-s+r*gi,270)),e.push(Ve("228-2550-003",151,n,0,-s+r*gi,90));return e.push(Ve("228-2550-004",151,-n,0,-s,270),Ve("228-2550-004",151,-n,0,s,0),Ve("228-2550-004",151,n,0,-s,180),Ve("228-2550-004",151,n,0,s,90)),e}const Ie=4,Ge=73,pr=14,yr=25,dc=72;function Mo({withBags:i=!0,outside:t=!0}={}){const e=(r,o)=>[(o-48.5)*mn,-(r-36.5)*mn],n=(r,o,a,l,c=0,u=0)=>{const[h,d]=e(a,l);return Ve(wi(r),o,h,vf-u*mn,d,c)},s=Zc(8,6);if(s.push(n("game-lu-pyramid",Ge,.5,.5,90),n("game-lu-pyramid",Ie,72.5,96.5,270)),s.push(n("game-lu-l4",0,30.5,36.5),n("game-lu-l4",0,42.5,60.5),n("game-lu-post",0,42.5,36.5),n("game-lu-post",0,30.5,60.5)),s.push(n("game-lu-wall",0,13.75,36.5,90),n("game-lu-wall",0,59.25,60.5,90)),s.push(n("game-lu-barrier",0,36.5,36.5,90),n("game-lu-barrier",0,36.5,60.5,90)),s.push(n("game-lu-floorgoal",Ge,38.5,6.5,90),n("game-lu-loadzone",Ie,64.5,6.5,90)),s.push(n("game-lu-floorgoal",Ie,34.5,90.5,90),n("game-lu-loadzone",Ge,8.5,90.5,90)),i){const r=(o,a,l)=>n(o===pr?"game-lu-beanbag-y":"game-lu-beanbag",o,a,l,0);if([[24.5,84.5],[36.5,84.5],[48.5,84.5],[6.5,78.5],[6.5,66.5],[36.5,66.5],[66.5,66.5],[42.5,48.5]].forEach(([o,a])=>s.push(r(Ge,o,a))),[[48.5,12.5],[36.5,12.5],[24.5,12.5],[66.5,18.5],[66.5,30.5],[36.5,30.5],[6.5,30.5],[30.5,48.5]].forEach(([o,a])=>s.push(r(Ie,o,a))),[[30.5,54.5],[30.5,42.5],[42.5,54.5],[42.5,42.5]].forEach(([o,a])=>s.push(r(pr,o,a))),t){for(let o=0;o<9;o++)s.push(Ve(wi(o===8?"game-lu-beanbag-y":"game-lu-beanbag"),o===8?pr:Ge,e(0,104+o%3*5)[0],0,e(2+Math.floor(o/3)*5,0)[1]));for(let o=0;o<9;o++)s.push(Ve(wi(o===8?"game-lu-beanbag-y":"game-lu-beanbag"),o===8?pr:Ie,e(0,-7-o%3*5)[0],0,e(71-Math.floor(o/3)*5,0)[1]))}}return s}function il({withPieces:i=!0,outside:t=!0}={}){const e=(r,o)=>[(r-48)*mn,-(o-36)*mn],n=(r,o,a,l,c=0,u=0)=>{const[h,d]=e(a,l);return Ve(wi(r),o,h,vf-u*mn,d,c)},s=Zc(8,6);s.push(n("game-mm-floorgoal",0,48,36),n("game-mm-standoff",yr,48,36)),s.push(n("game-mm-squaregoal",Ge,4,4),n("game-mm-squaregoal",Ie,92,4)),s.push(n("game-mm-trigoal",Ie,.5,71.5,0),n("game-mm-trigoal",Ge,95.5,71.5,270)),s.push(n("game-mm-loadzone",Ie,3,36,0),n("game-mm-loadzone",Ge,93,36,0));for(const[r,o]of[[30.4,2],[65.9,2],[42.4,70],[53.9,70]])s.push(n("game-mm-support",0,r,o));if(i){const r=(o,a,l,c=0)=>n("game-mm-pin",o,a,l,0,c);if([[7.4,7.1],[19.2,13],[36.6,13],[59.7,13],[77.1,13],[88.6,7.1],[25,24.4],[48.1,24.4],[71.3,24.4],[25,35.8],[36.6,35.8],[59.7,35.8],[71.3,35.8],[36.6,47.2],[59.7,47.2],[48.1,58.5]].forEach(([o,a])=>s.push(r(yr,o,a))),s.push(r(yr,48,36,9.5-1.15)),s.push(r(Ie,36.6,24.4),r(Ge,59.7,24.4)),s.push(r(Ie,30.4,2,2.05-1.15),r(Ge,65.9,2,2.05-1.15),r(Ge,42.4,70,2.05-1.15),r(Ie,53.9,70,2.05-1.15)),s.push(r(Ie,15.7,56.3),r(Ge,80.8,57.1)),s.push(n("game-mm-beam",dc,48.1,13),n("game-mm-beam",dc,48.1,47.2)),t)for(let o=0;o<6;o++)s.push(Ve(wi("game-mm-pin"),Ie,e(-8,0)[0],0,e(0,26+o*4)[1]),Ve(wi("game-mm-pin"),Ge,e(104,0)[0],0,e(0,26+o*4)[1]))}return s}function xf(i,t=2){const e=[];let n=0;const s=i.map(([o,a])=>{const l=wi(o),c=Nt.parts.get(l.toLowerCase());return{id:l,c:a,p:c}}),r=s.reduce((o,{p:a})=>o+(a.max[0]-a.min[0])+t*mn,-t*mn);for(const{id:o,c:a,p:l}of s){const c=l.max[0]-l.min[0];e.push(Ve(o,a,n-r/2-l.min[0],0,-(l.min[2]+l.max[2])/2)),n+=c+t*mn}return e}function oM(){return xf([["game-lu-beanbag",Ie],["game-lu-beanbag",Ge],["game-lu-beanbag-y",pr],["game-lu-l4",0],["game-lu-post",0],["game-lu-barrier",0],["game-lu-wall",0],["game-lu-pyramid",Ie]])}function aM(){return xf([["game-mm-pin",yr],["game-mm-pin",Ie],["game-mm-pin",Ge],["game-mm-beam",dc],["game-mm-standoff",yr],["game-mm-support",0],["game-mm-squaregoal",Ie],["game-mm-trigoal",Ge],["game-mm-floorgoal",0]],1.5)}async function lM(){try{const i=JSON.parse(new TextDecoder().decode(await Uy("lib/gamepieces.json.gz")));for(const[t,{t:e,e:n}]of Object.entries(i)){const s=e.map(r=>`3 ${r[0]} ${r.slice(1).join(" ")}`).concat(n.map(r=>`2 24 ${r.join(" ")}`));Yc(t+".ldr",s)}}catch(i){console.warn("Detailed game pieces unavailable, using simple shapes",i)}for(const i in _f)wi(i)}const cM=[{file:"ArmbotIQ.mpd",sub:"basesides.ldr",name:"Base Sides",from:"Armbot IQ",parts:24},{file:"ArmbotIQ.mpd",sub:"basepads.ldr",name:"Base Pads",from:"Armbot IQ",parts:15},{file:"ArmbotIQ.mpd",sub:"basetop.ldr",name:"Base Top",from:"Armbot IQ",parts:49},{file:"ArmbotIQ.mpd",sub:"basegearmech.ldr",name:"Base Gear Mech",from:"Armbot IQ",parts:99},{file:"ArmbotIQ.mpd",sub:"baseassembly.ldr",name:"Base Assembly",from:"Armbot IQ",parts:200},{file:"ArmbotIQ.mpd",sub:"shouldergearmech.ldr",name:"Shoulder Gear Mech",from:"Armbot IQ",parts:38},{file:"ArmbotIQ.mpd",sub:"shouldermotorplate.ldr",name:"Shoulder Motor Plate",from:"Armbot IQ",parts:12},{file:"ArmbotIQ.mpd",sub:"shoulderplate.ldr",name:"Shoulder Plate",from:"Armbot IQ",parts:42},{file:"ArmbotIQ.mpd",sub:"brainmotorshoulder.ldr",name:"Brain Motor Shoulder",from:"Armbot IQ",parts:126},{file:"ArmbotIQ.mpd",sub:"upperarm.ldr",name:"Upper Arm",from:"Armbot IQ",parts:49},{file:"ArmbotIQ.mpd",sub:"forearm.ldr",name:"Fore Arm",from:"Armbot IQ",parts:13},{file:"ArmbotIQ.mpd",sub:"elbow.ldr",name:"Elbow",from:"Armbot IQ",parts:23},{file:"ArmbotIQ.mpd",sub:"armassembly.ldr",name:"Arm Assembly",from:"Armbot IQ",parts:291},{file:"ArmbotIQ.mpd",sub:"gripper.ldr",name:"Gripper",from:"Armbot IQ",parts:45},{file:"ArmbotIQ.mpd",sub:"hand.ldr",name:"Hand",from:"Armbot IQ",parts:167},{file:"AutopilotRobot.mpd",sub:"leftsidedrive.ldr",name:"Left Side Drive",from:"Autopilot",parts:30},{file:"AutopilotRobot.mpd",sub:"rightsidedrive.ldr",name:"Right Side Drive",from:"Autopilot",parts:30},{file:"AutopilotRobot.mpd",sub:"frontstrut.ldr",name:"Front Strut",from:"Autopilot",parts:13},{file:"AutopilotRobot.mpd",sub:"rearstrut.ldr",name:"Rear Strut",from:"Autopilot",parts:33},{file:"AutopilotRobot.mpd",sub:"frontsensorrack.ldr",name:"Front Sensor Rack",from:"Autopilot",parts:39},{file:"Bankshot.mpd",sub:"tubesupportside.ldr",name:"Tube Support Side",from:"Bank Shot robot",parts:32},{file:"Bankshot.mpd",sub:"tubesupportmiddle.ldr",name:"Tube Support Middle",from:"Bank Shot robot",parts:28},{file:"ClawbotIQ.mpd",sub:"leftsidedrive.ldr",name:"Left Side Drive",from:"Clawbot IQ",parts:30},{file:"ClawbotIQ.mpd",sub:"rightsidedrive.ldr",name:"Right Side Drive",from:"Clawbot IQ",parts:30},{file:"ClawbotIQ.mpd",sub:"frontstrut.ldr",name:"Front Strut",from:"Clawbot IQ",parts:19},{file:"ClawbotIQ.mpd",sub:"rearstrut.ldr",name:"Rear Strut",from:"Clawbot IQ",parts:35},{file:"ClawbotIQ.mpd",sub:"shouldermounta.ldr",name:"Shoulder Mount A",from:"Clawbot IQ",parts:21},{file:"ClawbotIQ.mpd",sub:"shouldermountb.ldr",name:"Shoulder Mount B",from:"Clawbot IQ",parts:12},{file:"ClawbotIQ.mpd",sub:"frontbumper.ldr",name:"Front Bumper",from:"Clawbot IQ",parts:14},{file:"ClawbotIQ.mpd",sub:"rearrack.ldr",name:"Rear Rack",from:"Clawbot IQ",parts:28},{file:"ClawbotIQ.mpd",sub:"arm.ldr",name:"Arm",from:"Clawbot IQ",parts:178},{file:"ClawbotIQ.mpd",sub:"fingera.ldr",name:"Finger A",from:"Clawbot IQ",parts:52},{file:"ClawbotIQ.mpd",sub:"fingerb.ldr",name:"Finger B",from:"Clawbot IQ",parts:52},{file:"Ike.mpd",sub:"wheelsleft.ldr",name:"Wheelsleft",from:"Ike",parts:39},{file:"Ike.mpd",sub:"wheelsright.ldr",name:"Wheelsright",from:"Ike",parts:39},{file:"Ike.mpd",sub:"torso.ldr",name:"Torso",from:"Ike",parts:65},{file:"Ike.mpd",sub:"torsomotor.ldr",name:"Torsomotor",from:"Ike",parts:13},{file:"Ike.mpd",sub:"shoulders.ldr",name:"Shoulders",from:"Ike",parts:27},{file:"Ike.mpd",sub:"leftarm.ldr",name:"Leftarm",from:"Ike",parts:54},{file:"Ike.mpd",sub:"arms.ldr",name:"Arms",from:"Ike",parts:139},{file:"Ike.mpd",sub:"rightarm.ldr",name:"Rightarm",from:"Ike",parts:54},{file:"Ike.mpd",sub:"head.ldr",name:"Head",from:"Ike",parts:42},{file:"Ringmaster.mpd",sub:"postbase.ldr",name:"Postbase",from:"Ringmaster field",parts:38},{file:"Ringmaster.mpd",sub:"shortpost.ldr",name:"Shortpost",from:"Ringmaster field",parts:39},{file:"Ringmaster.mpd",sub:"longpost.ldr",name:"Longpost",from:"Ringmaster field",parts:39},{file:"Ringmaster.mpd",sub:"mediumpost.ldr",name:"Mediumpost",from:"Ringmaster field",parts:65},{file:"Ringmaster.mpd",sub:"viqcfield.ldr",name:"Viqcfield",from:"Ringmaster field",parts:56},{file:"Ringmaster.mpd",sub:"tray.ldr",name:"Tray",from:"Ringmaster field",parts:70},{file:"Ringmaster.mpd",sub:"bonustray.ldr",name:"Bonustray",from:"Ringmaster field",parts:98},{file:"Ringmaster.mpd",sub:"traystop.ldr",name:"Traystop",from:"Ringmaster field",parts:9},{file:"Ringmaster.mpd",sub:"traytrigger.ldr",name:"Traytrigger",from:"Ringmaster field",parts:44},{file:"Ringmaster.mpd",sub:"traytriggerplate.ldr",name:"Traytriggerplate",from:"Ringmaster field",parts:11},{file:"Ringmaster.mpd",sub:"traytriggerleft.ldr",name:"Traytriggerleft",from:"Ringmaster field",parts:50},{file:"Ringmaster.mpd",sub:"traytriggerright.ldr",name:"Traytriggerright",from:"Ringmaster field",parts:50},{file:"Ringmaster.mpd",sub:"score1-5.ldr",name:"Score 1 5",from:"Ringmaster field",parts:14},{file:"Ringmaster.mpd",sub:"score20.ldr",name:"Score 20",from:"Ringmaster field",parts:10},{file:"StandardDriveBase.mpd",sub:"leftsidedrive.ldr",name:"Left Side Drive",from:"Standard Drive Base",parts:30},{file:"StandardDriveBase.mpd",sub:"rightsidedrive.ldr",name:"Right Side Drive",from:"Standard Drive Base",parts:30},{file:"StandardDriveBase.mpd",sub:"frontstrut.ldr",name:"Front Strut",from:"Standard Drive Base",parts:13},{file:"StandardDriveBase.mpd",sub:"rearstrut.ldr",name:"Rear Strut",from:"Standard Drive Base",parts:27},{file:"V_Rex_Colorized.mpd",sub:"tail.ldr",name:"Tail",from:"V-Rex",parts:47},{file:"V_Rex_Colorized.mpd",sub:"foot1.ldr",name:"Foot 1",from:"V-Rex",parts:42},{file:"V_Rex_Colorized.mpd",sub:"foot2.ldr",name:"Foot 2",from:"V-Rex",parts:42},{file:"V_Rex_Colorized.mpd",sub:"wheel1.ldr",name:"Wheel 1",from:"V-Rex",parts:13},{file:"V_Rex_Colorized.mpd",sub:"wheel2.ldr",name:"Wheel 2",from:"V-Rex",parts:13},{file:"V_Rex_Colorized.mpd",sub:"lever1.ldr",name:"Lever 1",from:"V-Rex",parts:13},{file:"V_Rex_Colorized.mpd",sub:"lever2.ldr",name:"Lever 2",from:"V-Rex",parts:13},{file:"V_Rex_Colorized.mpd",sub:"leg1.ldr",name:"Leg 1",from:"V-Rex",parts:65},{file:"V_Rex_Colorized.mpd",sub:"head.ldr",name:"Head",from:"V-Rex",parts:119},{file:"V_Rex_Colorized.mpd",sub:"head2.ldr",name:"Head 2",from:"V-Rex",parts:25},{file:"V_Rex_Colorized.mpd",sub:"jaw.ldr",name:"Jaw",from:"V-Rex",parts:19},{file:"V_Rex_Colorized.mpd",sub:"leg2.ldr",name:"Leg 2",from:"V-Rex",parts:62},{file:"V_Rex_Colorized.mpd",sub:"arm1.ldr",name:"Arm 1",from:"V-Rex",parts:13},{file:"V_Rex_Colorized.mpd",sub:"arm2.ldr",name:"Arm 2",from:"V-Rex",parts:13}];function or(i,{max:t=24,color:e=7,colors:n=null,gap:s=32,rowWidth:r=640}={}){return()=>{const o=Nt.list.filter(i).slice(0,t),a=[];let l=0,c=0,u=0;o.forEach((f,g)=>{const v=f.max[0]-f.min[0],p=f.max[2]-f.min[2];l>0&&l+v>r&&(l=0,c+=u+s,u=0);const m=Math.round((l-f.min[0]-r/2)/8)*8,y=Math.round((c-f.min[2])/8)*8,x=-f.max[1];a.push({id:f.id,color:n?n[g%n.length]:e,m:[m,x,y,1,0,0,0,1,0,0,0,1]}),l+=v+s,u=Math.max(u,p)});const h=a.map(f=>f.m[2]),d=Math.round((Math.min(...h)+Math.max(...h))/2/8)*8;return a.forEach(f=>f.m[2]-=d),a}}function Hu(i,t){const e=[];for(const[n,s,r=1]of i)for(let o=0;o<r;o++)e.push([n,s]);return()=>hM(e.map(([n,s])=>({id:n,color:s})),t)}function hM(i,{gap:t=40,rowWidth:e=900}={}){const n=[];let s=0,r=0,o=0;for(const c of i){const u=Nt.parts.get(c.id.toLowerCase());if(!u)continue;const h=u.max[0]-u.min[0],d=u.max[2]-u.min[2];s>0&&s+h>e&&(s=0,r+=o+t,o=0),n.push({id:u.id,color:c.color,m:[Math.round((s-u.min[0]-e/2)/8)*8,-u.max[1],Math.round((r-u.min[2])/8)*8,1,0,0,0,1,0,0,0,1]}),s+=h+t,o=Math.max(o,d)}const a=n.map(c=>c.m[2]),l=Math.round((Math.min(...a)+Math.max(...a))/2/8)*8;return n.forEach(c=>c.m[2]-=l),n}const ar=i=>t=>i.test(t.name),uM=[73,4,14,2,25,22,11,26],_s={file:"Ringmaster.mpd",sub:"viqcfield.ldr"},Se=(i,t,e,n,s)=>({id:i,cat:"Robot assemblies",name:t,desc:e,file:n,sub:s,normalize:!0,assembly:!0}),Rn=4,cn=73,bo=2,sl=25,rl=14,ol=22,al={2:"228-2500-001",3:"228-2500-002",4:"228-2500-003-v2",5:"228-2500-004",6:"228-2500-005-v2",7:"228-2500-006",8:"228-2500-007-v2",9:"228-2500-008",10:"228-2500-009-v2",11:"228-2500-010",12:"228-2500-011-v2",13:"228-2500-012",14:"228-2500-013",16:"228-2500-014",18:"228-2500-015",20:"228-2500-016"},Wu="228-2500-086",dM=[1,0,0,0,1,0,0,0,1],Xu=[0,0,1,0,1,0,-1,0,0],$u=[1,0,0,0,0,-1,0,1,0];function So(i,t,{color:e=72,pins:n=0,braces:s=0}={}){return()=>{const r=[],o=(i-1)*16,a=(t-1)*16;for(const l of[-1,1])r.push({id:al[t],color:e,m:[l*o,0,0,...dM]});for(const l of[-1,1])r.push({id:al[i],color:e,m:[0,-16,l*a,...Xu]});for(let l=1;l<=s;l++){const c=-a+Math.round(2*a*l/(s+1)/32)*32;r.push({id:al[i],color:e,m:[0,-16,c,...Xu]});for(const u of[-1,1])r.push({id:Wu,color:n,m:[u*o,0,c,...$u]})}for(const l of[-1,1])for(const c of[-1,1])r.push({id:Wu,color:n,m:[l*o,0,c*a,...$u]});return r}}const fM=[[4,6],[4,8],[6,8],[6,10],[8,10],[8,12],[10,12],[10,14],[12,16],[12,20]],pM={Wheelsleft:"Left wheel pod",Wheelsright:"Right wheel pod",Torsomotor:"Torso motor",Leftarm:"Left arm",Rightarm:"Right arm",Postbase:"Post base",Shortpost:"Short post",Longpost:"Long post",Mediumpost:"Medium post",Bonustray:"Bonus tray",Traystop:"Tray stop",Traytrigger:"Tray trigger",Traytriggerplate:"Tray trigger plate",Traytriggerleft:"Tray trigger (left)",Traytriggerright:"Tray trigger (right)","Score 1 5":"Score marker 1–5","Score 20":"Score marker 20","Fore Arm":"Forearm","Finger A":"Claw finger (left)","Finger B":"Claw finger (right)"},mM=new Set(["standarddrivebase.mpd|leftsidedrive.ldr","standarddrivebase.mpd|rearstrut.ldr","clawbotiq.mpd|arm.ldr","clawbotiq.mpd|fingera.ldr","clawbotiq.mpd|shouldermounta.ldr","clawbotiq.mpd|frontbumper.ldr","clawbotiq.mpd|rearrack.ldr","armbotiq.mpd|gripper.ldr","armbotiq.mpd|hand.ldr","armbotiq.mpd|armassembly.ldr","armbotiq.mpd|baseassembly.ldr","autopilotrobot.mpd|frontsensorrack.ldr","ringmaster.mpd|tray.ldr","ringmaster.mpd|mediumpost.ldr","ike.mpd|head.ldr","ike.mpd|leftarm.ldr","ike.mpd|wheelsleft.ldr","v_rex_colorized.mpd|head.ldr","v_rex_colorized.mpd|leg1.ldr","v_rex_colorized.mpd|tail.ldr"]),gM=cM.filter(i=>i.sub!=="viqcfield.ldr"&&!mM.has(i.file.toLowerCase()+"|"+i.sub)).map(i=>({id:"x-"+i.file.replace(/\W/g,"")+"-"+i.sub.replace(/\W/g,""),cat:"More assemblies · "+i.from,name:pM[i.name]||i.name,desc:`${i.parts} parts, taken from the official ${i.from}.`,file:i.file,sub:i.sub,normalize:!0,assembly:!0})),mr=["Beams","Plates & Panels","Connectors"],vi=(i,t,e,n,s)=>({id:i+"-"+s.toLowerCase(),cat:"Team colours",name:`${t} (${s})`,desc:`${t} with its frame in ${s.toLowerCase()} alliance colours.`,file:e,recolor:{cats:mr,to:n}}),jn=[{id:"blank",cat:"Start fresh",name:"Blank studio",desc:"An empty build plate — start from scratch.",icon:'<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>',build:()=>[]},{id:"levelup",cat:"Competition fields",field:!0,name:"Level Up (2026–27)",desc:"This season’s field: Pyramid Goals, L4 Goals, walls, barriers and all 38 Bean Bags in their starting spots.",build:()=>Mo()},{id:"levelup-empty",cat:"Competition fields",field:!0,name:"Level Up — goals only",desc:"Level Up field elements without Bean Bags, for planning paths and reach.",build:()=>Mo({withBags:!1})},{id:"levelup-claw",cat:"Competition fields",field:!0,name:"Clawbot on Level Up",desc:"A Clawbot IQ at its starting wall on the Level Up field.",compose:[{build:()=>Mo({outside:!1})},{file:"ClawbotIQ.mpd",normalize:!0,at:[0,-.44],alongLong:!0}]},{id:"mixmatch",cat:"Competition fields",field:!0,name:"Mix & Match (2025–26)",desc:"Last season’s field: Triangle, Square, Floor and Standoff Goals with Pins and Beams set up for a Teamwork match.",build:()=>il()},{id:"mixmatch-empty",cat:"Competition fields",field:!0,name:"Mix & Match — goals only",desc:"Mix & Match goals and supports with no Pins or Beams.",build:()=>il({withPieces:!1})},{id:"field68",cat:"Competition fields",field:!0,name:"Empty 6 × 8 ft field",desc:"Today’s standard IQ field: 48 tiles and the full perimeter.",build:()=>Zc(8,6)},{id:"lu-kit",cat:"Competition fields",name:"Level Up game pieces",desc:"Red, blue and yellow Bean Bags, a Pyramid Goal and an L4 Goal.",build:()=>oM()},{id:"mm-kit",cat:"Competition fields",name:"Mix & Match game pieces",desc:"Orange, red and blue Pins, a Beam and each kind of goal.",build:()=>aM()},{id:"field",cat:"Past games (4 × 8 ft)",field:!0,name:"Classic 4 × 8 ft field",desc:"The older 32-tile IQ field used up to 2018.",..._s,normalize:!0},{id:"clawfield",cat:"Past games (4 × 8 ft)",field:!0,name:"Clawbot on the classic field",desc:"A Clawbot IQ parked in the starting zone.",compose:[{..._s,normalize:!0},{file:"ClawbotIQ.mpd",normalize:!0,at:[-.36,0],yaw:90}]},{id:"ringmaster",cat:"Past games (4 × 8 ft)",field:!0,name:"Ringmaster (2015)",desc:"Full IQ Challenge Ringmaster field with posts, trays and all 63 rings.",file:"Ringmaster.mpd",normalize:!0},{id:"highrise",cat:"Past games (4 × 8 ft)",field:!0,name:"Highrise practice (2014)",desc:"Field with red, blue and green Highrise cubes to stack.",compose:[{..._s,normalize:!0},{scatter:{id:"228-3251-001",colors:[Rn,cn,bo],n:21,seed:3}}]},{id:"bankshot",cat:"Past games (4 × 8 ft)",field:!0,name:"Bank Shot practice (2016)",desc:"Field with the Bank Shot goal, ramp and balls.",compose:[{..._s,normalize:!0},{place:{id:"228-4251-013c01",color:15,at:[.44,0],yaw:90}},{place:{id:"228-4251-015c01",color:15,at:[.02,0],yaw:90}},{scatter:{id:"228-4251-010",colors:[sl,cn],n:12,seed:7,keep:[-.45,-.1]}}]},{id:"crossover",cat:"Past games (4 × 8 ft)",field:!0,name:"Crossover practice (2016)",desc:"Field with orange and blue Crossover hexballs.",compose:[{..._s,normalize:!0},{scatter:{id:"228-4844-001c01",colors:[sl,cn],n:14,seed:11}}]},{id:"addup",cat:"Past games (4 × 8 ft)",field:!0,name:"Add It Up practice (2017)",desc:"Field with large and small buckyballs plus rings.",compose:[{..._s,normalize:!0},{scatter:{id:"276-2728-010",colors:[rl,ol],n:4,seed:5}},{scatter:{id:"228-2984-020",colors:[rl,ol],n:8,seed:9}},{scatter:{id:"276-1556-003",colors:[bo],n:4,seed:13}}]},{id:"gamekit",cat:"Past games (4 × 8 ft)",name:"Game element kit",desc:"One of every IQ Challenge game piece in the library, side by side.",build:Hu([["228-3251-001",Rn],["228-3251-001",cn],["228-3251-001",bo],["228-5371-001",Rn],["228-4251-010",sl],["228-4844-001c01",cn],["276-2728-010",rl],["228-2984-020",ol],["276-1556-003",bo]],{rowWidth:1400,gap:60})},{id:"compkit",cat:"Starter kits",name:"Competition electronics",desc:"A legal IQ set: Brain with battery & radio, 6 Smart Motors, controller and sensors.",build:Hu([["228-2540c03",0],["228-2560",0,6],["228-2530c02",0],["228-3011",0],["228-3012",0],["228-3014",0],["228-3010",0],["228-2677-1",0,2]],{rowWidth:1100})},{id:"beams",cat:"Starter kits",name:"Beam kit",desc:"Every straight beam size laid out and ready to grab.",build:or(ar(/^Beam 1 x \d+$|^Beam 2 x \d+$/),{colors:uM,max:22})},{id:"plates",cat:"Starter kits",name:"Plates & panels",desc:"Flat plates for chassis floors and walls.",build:or(ar(/^Plate /),{color:73,max:12,rowWidth:900})},{id:"motion",cat:"Starter kits",name:"Gears, axles & wheels",desc:"Drivetrain essentials — gears, axles, wheels and tires.",build:or(ar(/^(Gear|Axle \d+ M Metal|Wheel|Tire|Pulley|Sprocket)/),{colors:[72,73,4,14,0],max:30,rowWidth:800})},{id:"pins",cat:"Starter kits",name:"Pins & connectors",desc:"The small stuff that holds everything together.",build:or(ar(/^(Pin |Connector )/),{colors:[0,7,73,4,14,2],max:40,rowWidth:560})},{id:"electronics",cat:"Starter kits",name:"Electronics bench",desc:"Robot Brain, Smart Motors, sensors and the controller.",build:or(ar(/^(Robot Brain|Smart Motor|Sensor|Controller$|Battery)/),{color:0,max:12,rowWidth:720})},{id:"drivebase",cat:"Official robots",name:"Standard Drive Base",desc:"The classic 2-motor VEX IQ drive base. A great starting chassis.",file:"StandardDriveBase.mpd"},{id:"clawbot",cat:"Official robots",name:"Clawbot IQ",desc:"Drive base with a lifting arm and a claw.",file:"ClawbotIQ.mpd"},{id:"armbot",cat:"Official robots",name:"Armbot IQ",desc:"A stationary robot arm with rotating base.",file:"ArmbotIQ.mpd"},{id:"autopilot",cat:"Official robots",name:"Autopilot",desc:"Sensor-driven autonomous robot.",file:"AutopilotRobot.mpd"},{id:"bankshotbot",cat:"Official robots",name:"Bank Shot field robot",desc:"IQ Challenge Bank Shot build with tube supports.",file:"Bankshot.mpd"},Se("a-leftdrive","Drive side module","One side of the Standard Drive Base: motor, gears and two wheels.","StandardDriveBase.mpd","leftsidedrive.ldr"),Se("a-rearstrut","Rear strut","Rear cross-brace that ties a drive base together.","StandardDriveBase.mpd","rearstrut.ldr"),Se("a-clawarm","Clawbot arm","The Clawbot lifting arm with its gearing.","ClawbotIQ.mpd","arm.ldr"),Se("a-finger","Claw finger","One Clawbot claw finger — build a pair.","ClawbotIQ.mpd","fingera.ldr"),Se("a-shoulder","Shoulder mount","Clawbot shoulder tower that holds the arm motor.","ClawbotIQ.mpd","shouldermounta.ldr"),Se("a-bumper","Front bumper","Clawbot front bumper with a Bumper Switch.","ClawbotIQ.mpd","frontbumper.ldr"),Se("a-rack","Rear rack","Clawbot rear rack for the Brain.","ClawbotIQ.mpd","rearrack.ldr"),Se("a-gripper","Gripper","Armbot gripper with geared jaws.","ArmbotIQ.mpd","gripper.ldr"),Se("a-hand","Robot hand","Armbot hand assembly.","ArmbotIQ.mpd","hand.ldr"),Se("a-armasm","Two-joint arm","Armbot upper arm, elbow and forearm.","ArmbotIQ.mpd","armassembly.ldr"),Se("a-turntable","Turntable base","Armbot rotating base with gear mechanism.","ArmbotIQ.mpd","baseassembly.ldr"),Se("a-sensorrack","Sensor rack","Autopilot front rack with distance and colour sensors.","AutopilotRobot.mpd","frontsensorrack.ldr"),Se("a-tray","Scoring tray","Ringmaster ring tray.","Ringmaster.mpd","tray.ldr"),Se("a-post","Ring post","Ringmaster scoring post with base.","Ringmaster.mpd","mediumpost.ldr"),Se("a-ikehead","Ike head","Ike the robot’s head.","Ike.mpd","head.ldr"),Se("a-ikearm","Ike arm","Ike’s articulated arm.","Ike.mpd","leftarm.ldr"),Se("a-ikewheels","Ike wheel pod","Ike’s wheeled leg.","Ike.mpd","wheelsleft.ldr"),Se("a-rexhead","V-Rex head","Dinosaur head with moving jaw.","V_Rex_Colorized.mpd","head.ldr"),Se("a-rexleg","V-Rex walking leg","Linkage leg from the V-Rex.","V_Rex_Colorized.mpd","leg1.ldr"),Se("a-rextail","V-Rex tail","Swinging dinosaur tail.","V_Rex_Colorized.mpd","tail.ldr"),{id:"earbot-anim",cat:"Full robot · AirPods into an ear",keep:!0,anim:!0,name:"▶ The whole thing, animated",desc:"One robot doing the full job: drive up, flip the lid, pinch an AirPod, lift it out, drive to the mannequin and put it in the ear. Press play.",file:"EarBot-animated.mpd"},{id:"ear-1",cat:"Full robot · AirPods into an ear",keep:!0,name:"1 · Drive up",desc:"Drivetrain, turntable, white arm and black claw, sensor rack and Brain — 5 motors. It rolls up to a closed AirPods case.",file:"EarBot-1-approach.mpd"},{id:"ear-2",cat:"Full robot · AirPods into an ear",keep:!0,name:"2 · Flip the lid",desc:"The claw lifts the lid open on its hinge.",file:"EarBot-2-open-lid.mpd"},{id:"ear-3",cat:"Full robot · AirPods into an ear",keep:!0,name:"3 · Pinch an AirPod",desc:"The claw closes to 18 mm around the right AirPod’s head.",file:"EarBot-3-pinch.mpd"},{id:"ear-4",cat:"Full robot · AirPods into an ear",keep:!0,name:"4 · Lift it out",desc:"The arm raises the AirPod clear of the case.",file:"EarBot-4-lift-out.mpd"},{id:"ear-5",cat:"Full robot · AirPods into an ear",keep:!0,name:"5 · Into the ear",desc:"The robot drives to the mannequin and seats the AirPod 3 mm into the ear canal.",file:"EarBot-5-in-ear.mpd"},{id:"ear-6",cat:"Full robot · AirPods into an ear",keep:!0,name:"6 · Let go",desc:"The claw opens and backs off, leaving the AirPod in the ear.",file:"EarBot-6-let-go.mpd"},{id:"mech-gear1to5",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Gear ratio 5:1 (12T → 60T)",desc:"A 12-tooth gear drives a 60-tooth gear: 5× slower, 5× the torque — the Clawbot arm uses this.",file:"Mech-Gear1to5.mpd"},{id:"mech-gear1to3",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Gear ratio 3:1 (12T → 36T)",desc:"12-tooth driving 36-tooth, two holes apart: 3× the torque.",file:"Mech-Gear1to3.mpd"},{id:"mech-gear3to1",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Gear ratio 1:3 (36T → 12T)",desc:"36-tooth driving 12-tooth: 3× faster — good for flywheels and intakes.",file:"Mech-Gear3to1.mpd"},{id:"mech-gear1to1",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Gear ratio 1:1 (36T → 36T)",desc:"Equal gears three holes apart: same speed, opposite direction.",file:"Mech-Gear1to1.mpd"},{id:"mech-gearidler",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Idler gear (36T → 36T → 36T)",desc:"A middle idler gear makes the output turn the SAME way as the driver.",file:"Mech-GearIdler.mpd"},{id:"mech-gear2to1",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Gear ratio 2:1 (24T → 48T)",desc:"24-tooth driving 48-tooth, three holes apart: twice the torque, half the speed.",file:"Mech-Gear2to1.mpd"},{id:"mech-gear5to1speed",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Gear ratio 1:5 (60T → 12T)",desc:"60-tooth driving 12-tooth: the output spins 5× faster but with only 1/5 of the torque.",file:"Mech-Gear5to1Speed.mpd"},{id:"mech-gearcompound",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Compound gears 15:1",desc:"Two stages (12→60, then 12→36 on the same axle) multiply: 5 × 3 = 15× the torque.",file:"Mech-GearCompound.mpd"},{id:"mech-rackpinion",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Rack and pinion",desc:"A 12-tooth pinion slides a gear rack in a straight line — used for linear lifts and pushers.",file:"Mech-RackPinion.mpd"},{id:"mech-wormdrive",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Worm drive 36:1",desc:"A worm screw turns a 36-tooth gear one tooth per turn: huge torque, and the gear can't turn the worm back — great for holding an arm up.",file:"Mech-WormDrive.mpd"},{id:"mech-planetary",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Planetary gearset 5:1",desc:"A sun gear drives three planet gears inside a 60-tooth ring gear. With the planets held still, the ring turns 5× slower, backwards.",file:"Mech-Planetary.mpd"},{id:"mech-crowngear",cat:"Gears · animated",keep:!0,anim:!0,name:"▶ Crown gear: 90° turn",desc:"A 12-tooth gear on a sideways axle drives a 36-tooth crown gear: the motion turns a corner, with 3:1 torque.",file:"Mech-CrownGear.mpd"},{id:"mech-fourbar",cat:"Mechanisms · animated",keep:!0,anim:!0,name:"▶ Four-bar lift",desc:"Two parallel arms pinned to a tower and a coupler: the platform rises but stays level. Motor on the lower pivot.",file:"Mech-FourBar.mpd"},{id:"mech-turntable",cat:"Mechanisms · animated",keep:!0,anim:!0,name:"▶ Turntable turret",desc:"A Large Turntable lets an arm swing left and right on top of a robot — like a crane or a shooter turret.",file:"Mech-Turntable.mpd"},{id:"mech-intake",cat:"Mechanisms · animated",keep:!0,anim:!0,name:"▶ Roller intake",desc:"Two spinning axles with rubber intake flaps squeeze a ball and pull it into the robot.",file:"Mech-Intake.mpd"},{id:"mech-catapult",cat:"Mechanisms · animated",keep:!0,anim:!0,name:"▶ Catapult",desc:"A rubber-band catapult arm flings a ball across the field (shown in slow motion with real gravity).",file:"Mech-Catapult.mpd"},{id:"mech-drivesquare",cat:"Robots in action · animated",keep:!0,anim:!0,name:"▶ Drive base: drive a square",desc:"The Standard Drive Base on a 6 × 8 ft field: straight moves and 90° turns in place, like a first autonomous program.",file:"Mech-DriveSquare.mpd"},{id:"mech-clawbotcube",cat:"Robots in action · animated",keep:!0,anim:!0,name:"▶ Clawbot picks up a cube",desc:"The official Clawbot IQ drives up, grabs a Highrise cube, lifts it, turns around and sets it down.",file:"Mech-ClawbotCube.mpd"},{id:"mech-clawbotstack",cat:"Robots in action · animated",keep:!0,anim:!0,name:"▶ Clawbot stacks two cubes",desc:"The Clawbot grabs a Highrise cube, carries it high and sets it on top of another one.",file:"Mech-ClawbotStack.mpd"},{id:"full-1",cat:"Full robot · carry the case",keep:!0,name:"1 · Approach",desc:"The full robot drives up to an AirPods case.",file:"FullRobot-1-approach.mpd"},{id:"full-2",cat:"Full robot · carry the case",keep:!0,name:"2 · Grab",desc:"Claw closed on the case.",file:"FullRobot-2-grab.mpd"},{id:"full-3",cat:"Full robot · carry the case",keep:!0,name:"3 · Carry",desc:"Arm up, turret swung round, driving to the next spot.",file:"FullRobot-3-carry.mpd"},{id:"full-4",cat:"Full robot · carry the case",keep:!0,name:"4 · Place",desc:"Set down on the second station.",file:"FullRobot-4-place.mpd"},{id:"arm-reach",cat:"VEX robot arm · AirPods",keep:!0,name:"1 · Reach",desc:"Desk robot arm built only from VEX IQ parts, claw open over an AirPods case on its pickup pad.",file:"VexArm-1-reach.mpd"},{id:"arm-grab",cat:"VEX robot arm · AirPods",keep:!0,name:"2 · Grab",desc:"The claw closes to 117 LDU (≈46 mm) and grips the case across its width.",file:"VexArm-2-grab.mpd"},{id:"arm-lift",cat:"VEX robot arm · AirPods",keep:!0,name:"3 · Lift & turn",desc:"Arm raised 45° and the turntable swung 45°, carrying the AirPods.",file:"VexArm-3-lift.mpd"},{id:"arm-place",cat:"VEX robot arm · AirPods",keep:!0,name:"4 · Place",desc:"Turned 90° and lowered: the case is set down on the second pad and released.",file:"VexArm-4-place.mpd"},{id:"lu-duo",cat:"Competition fields",field:!0,name:"Level Up — two Clawbots",desc:"A full Teamwork match: both robots at their starting walls on the Level Up field.",compose:[{build:()=>Mo({outside:!1})},{file:"ClawbotIQ.mpd",normalize:!0,at:[0,-.44],alongLong:!0,recolor:{cats:mr,to:Rn}},{file:"ClawbotIQ.mpd",normalize:!0,at:[0,.44],alongLong:!0,yaw:180,recolor:{cats:mr,to:cn}}]},{id:"mm-duo",cat:"Competition fields",field:!0,name:"Mix & Match — two Clawbots",desc:"Red and blue Clawbots set up beside their Triangle Goals on the Mix & Match field.",compose:[{build:()=>il({outside:!1})},{file:"ClawbotIQ.mpd",normalize:!0,at:[-.3,-.27],alongLong:!0,recolor:{cats:mr,to:Rn}},{file:"ClawbotIQ.mpd",normalize:!0,at:[.3,-.27],alongLong:!0,yaw:180,recolor:{cats:mr,to:cn}}]},...fM.map(([i,t])=>({id:`frame-${i}x${t}`,cat:"Chassis frames",name:`Beam frame ${i} × ${t}`,desc:`A ${i}×${t}-hole rectangle of beams pinned at the corners — a solid start for a drive base.`,build:So(i,t)})),{id:"frame-ladder",cat:"Chassis frames",name:"Ladder frame 8 × 16",desc:"Long frame with two cross braces, good for a 6-wheel drive.",build:So(8,16,{braces:2})},{id:"frame-red",cat:"Chassis frames",name:"Red frame 6 × 10",desc:"A 6×10 frame in red alliance colours.",build:So(6,10,{color:Rn})},{id:"frame-blue",cat:"Chassis frames",name:"Blue frame 6 × 10",desc:"A 6×10 frame in blue alliance colours.",build:So(6,10,{color:cn})},vi("drivebase","Standard Drive Base","StandardDriveBase.mpd",Rn,"Red"),vi("drivebase","Standard Drive Base","StandardDriveBase.mpd",cn,"Blue"),vi("clawbot","Clawbot IQ","ClawbotIQ.mpd",Rn,"Red"),vi("clawbot","Clawbot IQ","ClawbotIQ.mpd",cn,"Blue"),vi("autopilot","Autopilot","AutopilotRobot.mpd",Rn,"Red"),vi("autopilot","Autopilot","AutopilotRobot.mpd",cn,"Blue"),vi("armbot","Armbot IQ","ArmbotIQ.mpd",Rn,"Red"),vi("armbot","Armbot IQ","ArmbotIQ.mpd",cn,"Blue"),...gM,{id:"vrex",cat:"Showcase",name:"V-Rex",desc:"Walking dinosaur — a big showcase build.",file:"V_Rex.mpd"},{id:"vrexc",cat:"Showcase",name:"V-Rex (colour)",desc:"The V-Rex in full colour.",file:"V_Rex_Colorized.mpd"},{id:"ike",cat:"Showcase",name:"Ike",desc:"A huge community showcase model.",file:"Ike.mpd"},{id:"clock",cat:"Practice",name:"Clock",desc:"SnapCAD tutorial exercise.",file:"Clock.ldr"},{id:"tractor",cat:"Practice",name:"Tractor",desc:"SnapCAD tutorial exercise.",file:"Tractor.ldr"},{id:"hand",cat:"Practice",name:"Robot hand",desc:"SnapCAD tutorial exercise.",file:"RightHandNoP.ldr"}],qu={new:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6M9 15h6"/>',template:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',save:'<path d="M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v5h8V3M7 21v-7h10v7"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',cursor:'<path d="m4 4 7 17 2.5-7.5L21 11z"/>',move:'<path d="M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3"/>',rotate:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',resize:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',fit:'<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 2-2.7 2.4-2.7 4"/><path d="M12 17.5h.01"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/><path d="M5 21h14"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/><path d="M5 3h14"/>',"arrow-up":'<path d="M12 19V5M6 11l6-6 6 6"/>',"arrow-down":'<path d="M12 5v14M6 13l6 6 6-6"/>',"arrow-left":'<path d="M19 12H5M11 6l-6 6 6 6"/>',"arrow-right":'<path d="M5 12h14M13 6l6 6-6 6"/>',slides:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M10 8.5v5l4-2.5z"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14.2A5.5 5.5 0 0 1 22 20"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3.5-3.5a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3.5 3.5a4 4 0 0 0 5.7 5.7l1-1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',code:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',plug:'<path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',upload:'<path d="M12 19V5M6 11l6-6 6 6"/><path d="M5 21h14"/>',print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>'},Zt=i=>qu[i]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${qu[i]}</svg>`:"",fc=new At().makeRotationX(Math.PI),pc=i=>new At().set(i[3],i[4],i[5],i[0],i[6],i[7],i[8],i[1],i[9],i[10],i[11],i[2],0,0,0,1),vM=()=>new Promise(i=>setTimeout(i,0));function _M(i){const t=l=>{const c=(Nt.parts.get(l.toLowerCase())||{}).cat;return c==="Wheels & Tires"?2:c==="Axles"||c==="Gears & Chain"?1:0},e=i.map((l,c)=>{const u=fc.clone().multiply(pc(l.m)),h=Bs(l.id).applyMatrix4(u);return{i:c,p:l,r:t(l.id),y:Math.round(h.min.y/8),x:h.min.x,z:h.min.z}});e.sort((l,c)=>l.r-c.r||l.y-c.y||l.z-c.z||l.x-c.x);const n=e.length;if(!n)return[];const s=Math.min(60,Math.max(1,Math.ceil(n/4))),r=Math.ceil(n/s),o=[];let a=[];for(const l of e)(a.length>=r||a.length>=Math.ceil(r/2)&&(l.y>a[a.length-1].y+4||l.r!==a[a.length-1].r))&&(o.push(a),a=[]),a.push(l);return a.length&&o.push(a),o.map(l=>l.map(c=>c.i))}async function xM(i,t,{partThumb:e,team:n="",onProgress:s=()=>{}}={}){const a=new Fc({antialias:!0,alpha:!1,preserveDrawingBuffer:!0});a.setSize(1280,800,!1),a.outputColorSpace=Re,a.setClearColor(16054267,1);const l=new oa;$c(a,l,{exposure:.92}),qc(l);const c=new qe(30,1280/800,1,1e5),u=i.map(x=>{const _=Pr(x.id,x.color);return _.matrix.copy(fc.clone().multiply(pc(x.m))),_.matrixWorldNeedsUpdate=!0,l.add(_),_}),h=new Tn;i.forEach(x=>h.union(Bs(x.id).applyMatrix4(fc.clone().multiply(pc(x.m)))));const d=h.getBoundingSphere(new Hs),f=d.radius/Math.sin(Si.degToRad(13))*1.05;c.position.copy(d.center).add(new E(1,.85,1.3).normalize().multiplyScalar(f)),c.lookAt(d.center),c.near=f*.02,c.far=f*5,c.updateProjectionMatrix();const g=()=>(l.updateMatrixWorld(!0),a.render(l,c),a.domElement.toDataURL("image/jpeg",.9)),v=x=>{const _=new Map;for(const C of x){const T=i[C],A=T.id+"|"+T.color;_.set(A,(_.get(A)||0)+1)}return[..._].map(([C,T])=>{const[A,P]=C.split("|"),b=Nt.parts.get(A.toLowerCase());return{id:A,color:+P,count:T,name:b?b.name:A,colorName:ni(+P).name,thumb:e(A,+P)}}).sort((C,T)=>T.count-C.count)},p=_M(i),m=[];u.forEach(x=>x.userData.sel.visible=!1),m.push({kind:"cover",img:g(),name:t,team:n,total:p.length,count:i.length});const y=new Array(i.length);p.forEach((x,_)=>x.forEach(C=>y[C]=_));for(let x=0;x<p.length;x++)u.forEach((_,C)=>{_.visible=y[C]<=x,_.userData.sel.visible=y[C]===x}),m.push({kind:"step",img:g(),step:x+1,total:p.length,callouts:v(p[x])}),s((x+1)/(p.length+1)),await vM();return u.forEach(x=>{x.visible=!0,x.userData.sel.visible=!1}),m.push({kind:"parts",name:t,callouts:v(i.map((x,_)=>_)),count:i.length}),a.dispose(),a.forceContextLoss(),s(1),m}const gr=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function yf(i,t){const e=n=>`<div class="cl"><div class="ct" style="background-image:url(${n.thumb})"></div><b>${n.count}×</b><span>${gr(n.name)}<i>${gr(n.colorName)}</i></span></div>`;return i.kind==="cover"?`<section class="sl cover"><div class="cv-l"><img class="lg" src="${t}"/><h1>${gr(i.name)}</h1><p>${i.team?gr(i.team)+" · ":""}Build instructions</p><div class="meta"><span>${i.count} parts</span><span>${i.total} steps</span></div><small>Made with SnapCAD+</small></div><img class="hero" src="${i.img}"/></section>`:i.kind==="parts"?`<section class="sl parts"><h2>Parts list <small>${i.count} parts</small></h2><div class="pg">${i.callouts.map(e).join("")}</div></section>`:`<section class="sl step"><img class="shot" src="${i.img}"/><div class="num">${i.step}<small>/ ${i.total}</small></div><div class="need"><h3>Add these</h3>${i.callouts.map(e).join("")}</div></section>`}const Mf=`
.sl{position:relative;width:100%;aspect-ratio:16/10;background:#f4f7fb;color:#13202f;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;border-radius:14px}
.sl .shot{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.sl .num{position:absolute;left:3.5%;top:4%;font-size:clamp(28px,6vw,84px);font-weight:900;color:#0b7fd0;line-height:1;letter-spacing:-.03em}
.sl .num small{font-size:.32em;color:#7b8a9c;font-weight:700;margin-left:.3em;letter-spacing:0}
.sl .need{position:absolute;right:2.5%;top:4%;max-height:92%;overflow:hidden;background:#fff;border:2px solid #0b7fd0;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;box-shadow:0 8px 30px #0b7fd022;max-width:34%}
.sl .need h3{margin:0;font-size:13px;text-transform:uppercase;letter-spacing:.1em;color:#0b7fd0}
.cl{display:flex;align-items:center;gap:10px}
.cl .ct{width:54px;height:54px;flex:none;background:#eef2f7 center/contain no-repeat;border-radius:8px}
.cl b{font-size:18px;min-width:34px}
.cl span{font-size:12.5px;font-weight:600;line-height:1.25}
.cl i{display:block;font-style:normal;color:#7b8a9c;font-weight:500;font-size:11px}
.cover{display:flex;align-items:center;background:linear-gradient(120deg,#ffffff 0%,#e8f3fd 100%)}
.cover .cv-l{width:38%;padding:0 0 0 5%;display:flex;flex-direction:column;gap:8px;z-index:1}
.cover .lg{width:30%;min-width:70px}
.cover h1{margin:6px 0 0;font-size:clamp(24px,4.2vw,58px);line-height:1;letter-spacing:-.03em}
.cover p{margin:0;font-size:clamp(14px,1.6vw,22px);color:#0b7fd0;font-weight:700}
.cover .meta{display:flex;gap:8px;margin-top:10px}
.cover .meta span{background:#0b7fd0;color:#fff;border-radius:999px;padding:5px 12px;font-weight:700;font-size:13px}
.cover small{color:#7b8a9c;margin-top:14px}
.cover .hero{position:absolute;right:0;top:0;width:66%;height:100%;object-fit:contain}
.parts{padding:3.5% 4%}
.parts h2{margin:0 0 14px;font-size:28px}.parts h2 small{font-size:15px;color:#7b8a9c;margin-left:8px}
.parts .pg{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 18px;max-height:86%;overflow:hidden}
`;function yM(i,t,e){return`<!doctype html><html><head><meta charset="utf-8"><title>${gr(t)} — build instructions</title><style>
html,body{margin:0;background:#0e1319}${Mf}
.deck{max-width:min(1280px,calc((100vh - 40px)*1.6));margin:20px auto}.deck .sl{display:none}.deck .sl.on{display:block}.cover.on{display:flex!important}
.nav{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);color:#cfd8e3;font:600 13px system-ui;background:#1b232d;padding:7px 14px;border-radius:999px}
@media print{@page{size:landscape;margin:0}html,body{background:#fff}.deck{max-width:none;margin:0}.deck .sl{display:block!important;border-radius:0;page-break-after:always;height:100vh;aspect-ratio:auto}.cover{display:flex!important}.nav{display:none}}
</style></head><body><div class="deck">${i.map(n=>yf(n,e)).join("")}</div><div class="nav">← → to flip · <span id="n"></span></div>
<script>const s=[...document.querySelectorAll('.sl')];let i=0;const go=k=>{i=Math.max(0,Math.min(s.length-1,k));s.forEach((e,j)=>e.classList.toggle('on',j===i));document.getElementById('n').textContent=(i+1)+' / '+s.length};
addEventListener('keydown',e=>{if(['ArrowRight',' ','PageDown'].includes(e.key))go(i+1);if(['ArrowLeft','PageUp'].includes(e.key))go(i-1)});addEventListener('click',e=>go(e.clientX>innerWidth/2?i+1:i-1));go(0);<\/script></body></html>`}const MM={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}]},wo="snapcadplus1-",bM=8,Eo=i=>Array.from({length:i},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join(""),ll=["#ff6b6b","#ffb020","#3ddc97","#b388ff","#4dd0e1","#ff80ab","#c0ca33","#ff8a65"],cl=(i,t)=>String(i??"").replace(/[<>&"\x00-\x1f]/g,"").slice(0,t);class SM{constructor({getModel:t,setModel:e,onPeers:n,onStatus:s,onSelection:r}){Object.assign(this,{getModel:t,setModel:e,onPeers:n,onStatus:s,onSelection:r}),this.on=!1,this.host=!1,this.code="",this.ws=null,this.peers={},this.id=0,this.nextId=1,this.users={},this.lastSent="",this.name=localStorage.getItem("snapcadplus.name")||"Builder"}get active(){return this.on}me(){return this.users[this.id]}sigOpen(t,e,n){let s;try{s=new WebSocket("wss://0.peerjs.com/peerjs?key=peerjs&id="+t+"&token="+Eo(10)+"&version=1.5.4")}catch{return n("Could not reach the connection server.")}this.ws=s;let r=!1;const o=setTimeout(()=>{r||(s.close(),n("The connection server did not answer."))},1e4);s.onmessage=a=>{let l;try{l=JSON.parse(a.data)}catch{return}l.type==="OPEN"?(r=!0,clearTimeout(o),clearInterval(this.hbT),this.hbT=setInterval(()=>{s.readyState===1&&s.send('{"type":"HEARTBEAT"}')},5e3),e()):l.type==="ID-TAKEN"?(clearTimeout(o),n("taken")):l.type==="ERROR"||l.type==="INVALID-KEY"?(clearTimeout(o),n("Connection server error.")):l.type==="EXPIRE"?this.host||n("Nobody is hosting with that code."):l.src&&this.sigMsg(l)},s.onerror=()=>{r||(clearTimeout(o),n("Could not reach the connection server."))},s.onclose=()=>{this.ws===s&&this.host&&this.on&&setTimeout(()=>{this.on&&this.host&&this.ws===s&&this.sigOpen(wo+this.code,()=>{},()=>{})},3e3)}}sig(t,e,n){const s=this.peers[t];n.type="data",n.connectionId=s?s.cid:"",e==="OFFER"&&Object.assign(n,{label:s.cid,reliable:!0,serialization:"json"}),this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify({type:e,payload:n,dst:t}))}makePeer(t,e,n){const s=new RTCPeerConnection(MM),r={src:t,cid:n||"dc_"+Eo(11).toLowerCase(),pc:s,q:[],id:null,ch:null};this.peers[t]=r,s.onicecandidate=a=>{a.candidate&&this.sig(t,"CANDIDATE",{candidate:a.candidate.toJSON()})},s.onconnectionstatechange=()=>{["failed","closed"].includes(s.connectionState)?this.peerGone(r):s.connectionState==="disconnected"&&setTimeout(()=>{s.connectionState==="disconnected"&&this.peerGone(r)},6e3)};const o=a=>{r.ch=a,a.onmessage=l=>{let c;try{c=JSON.parse(l.data)}catch{return}try{this.msg(r,c)}catch(u){console.error(u)}},a.onopen=()=>{e||this.raw(r,{t:"hello",name:this.name})},a.onclose=()=>this.peerGone(r)};return e?s.ondatachannel=a=>o(a.channel):o(s.createDataChannel("r")),r}async sigMsg(t){try{let e=this.peers[t.src];if(t.type==="OFFER"&&this.host){if(e&&(e.gone=1,e.pc.close()),Object.keys(this.users).length>=bM)return;e=this.makePeer(t.src,!0,t.payload.connectionId),await e.pc.setRemoteDescription(t.payload.sdp);for(const n of e.q)await e.pc.addIceCandidate(n);e.q=null,await e.pc.setLocalDescription(await e.pc.createAnswer()),this.sig(t.src,"ANSWER",{sdp:e.pc.localDescription})}else if(t.type==="ANSWER"&&e){await e.pc.setRemoteDescription(t.payload.sdp);for(const n of e.q||[])await e.pc.addIceCandidate(n);e.q=null}else t.type==="CANDIDATE"&&e&&(e.q?e.q.push(t.payload.candidate):await e.pc.addIceCandidate(t.payload.candidate))}catch(e){console.error(e)}}setName(t){this.name=cl(t,20).trim()||"Builder",localStorage.setItem("snapcadplus.name",this.name),this.on&&this.users[this.id]&&(this.users[this.id].name=this.name,this.broadcastUsers(),this.onPeers())}hostSession(){return new Promise((t,e)=>{const n=s=>{const r=Eo(6);this.sigOpen(wo+r,()=>{Object.assign(this,{on:!0,host:!0,code:r,id:0,nextId:1}),this.users={0:{name:this.name,color:ll[0],sel:[]}},this.lastSent=this.getModel().ldr,this.onPeers(),this.onStatus("hosting"),t(r)},o=>{o==="taken"&&s<3?(this.ws.close(),n(s+1)):(this.reset(),e(o))})};n(0)})}join(t){return t=String(t||"").toUpperCase().replace(/[^A-Z0-9]/g,""),new Promise((e,n)=>{this.reset(),this.code=t,this.wait={ok:e,no:n,to:setTimeout(()=>this.fail("Could not connect. Check the code and try again."),22e3)},this.sigOpen("snapg-"+Eo(14),async()=>{const s=this.makePeer(wo+t,!1);await s.pc.setLocalDescription(await s.pc.createOffer()),this.sig(wo+t,"OFFER",{sdp:s.pc.localDescription})},s=>this.fail(s==="taken"?"Try again.":s))})}fail(t){const e=this.wait;this.wait=null,this.reset(),e&&(clearTimeout(e.to),e.no(t))}reset(){clearInterval(this.hbT);const t=this.ws;if(this.ws=null,t)try{t.close()}catch{}for(const e in this.peers){const n=this.peers[e];n.gone=1;try{n.pc.close()}catch{}}Object.assign(this,{on:!1,host:!1,peers:{},id:0,users:{}})}leave(){if(this.on){for(const t in this.peers)this.raw(this.peers[t],{t:"bye"});this.reset(),this.onPeers(),this.onStatus("off")}}peerGone(t){if(!t.gone){t.gone=1,delete this.peers[t.src];try{t.pc.close()}catch{}if(this.wait)return this.fail("The connection failed.");if(this.on){if(!this.host)this.reset(),this.onPeers(),this.onStatus("host-left");else if(t.id!=null){const e=this.users[t.id];delete this.users[t.id],this.broadcastUsers(),this.onPeers(),this.onStatus("left",e&&e.name)}}}}raw(t,e){t.ch&&t.ch.readyState==="open"&&t.ch.send(JSON.stringify(e))}cast(t,e){for(const n in this.peers){const s=this.peers[n];s.id!==e&&this.raw(s,t)}}broadcastUsers(){this.host&&this.cast({t:"users",users:this.users})}msg(t,e){if(this.host){if(e.t==="hello"){const n=this.nextId++;t.id=n,this.users[n]={name:cl(e.name,20)||"Builder",color:ll[n%ll.length],sel:[]};const s=this.getModel();this.raw(t,{t:"welcome",id:n,code:this.code,users:this.users,ldr:s.ldr,name:s.name}),this.broadcastUsers(),this.onPeers(),this.onStatus("joined",this.users[n].name);return}if(t.id==null)return;if(e.t==="model")this.lastSent=e.ldr,this.setModel(e.ldr,e.name),this.cast({t:"model",ldr:e.ldr,name:e.name,by:t.id},t.id);else if(e.t==="sel"){const n=this.users[t.id];n&&(n.sel=(e.sel||[]).slice(0,5e3),this.cast({t:"sel",id:t.id,sel:n.sel},t.id),this.onSelection())}else if(e.t==="name"){const n=this.users[t.id];n&&(n.name=cl(e.name,20)||n.name,this.broadcastUsers(),this.onPeers())}else e.t==="bye"&&this.peerGone(t);return}if(e.t==="welcome"){Object.assign(this,{on:!0,host:!1,id:e.id,users:e.users,code:e.code}),this.lastSent=e.ldr,this.setModel(e.ldr,e.name,!0);const n=this.wait;this.wait=null,n&&(clearTimeout(n.to),n.ok(e.code)),this.onPeers(),this.onStatus("guest")}else if(e.t==="model")this.lastSent=e.ldr,this.setModel(e.ldr,e.name);else if(e.t==="users")this.users=e.users,this.onPeers(),this.onSelection();else if(e.t==="sel"){const n=this.users[e.id];n&&(n.sel=e.sel||[],this.onSelection())}else e.t==="bye"&&this.peerGone(t)}pushModel(){if(!this.on)return;const t=this.getModel();if(t.ldr===this.lastSent)return;this.lastSent=t.ldr;const e={t:"model",ldr:t.ldr,name:t.name};if(this.host)this.cast(e);else for(const n in this.peers)this.raw(this.peers[n],e)}pushSelection(t){if(!this.on)return;const e=this.users[this.id];e&&(e.sel=t);const n={t:"sel",id:this.id,sel:t};if(this.host)this.cast(n);else for(const s in this.peers)this.raw(this.peers[s],n)}pushName(){if(this.on)if(this.host)this.broadcastUsers();else for(const t in this.peers)this.raw(this.peers[t],{t:"name",name:this.name})}}const wM=[0,0,0,1,0,0,0,1,0,0,0,1];function EM(i,t,e,n){return[i[3]*t+i[4]*e+i[5]*n+i[0],i[6]*t+i[7]*e+i[8]*n+i[1],i[9]*t+i[10]*e+i[11]*n+i[2]]}function To(i,t){const e=i.slice(3),n=t.slice(3),s=[];for(let r=0;r<3;r++)for(let o=0;o<3;o++)s.push(e[r*3]*n[o]+e[r*3+1]*n[3+o]+e[r*3+2]*n[6+o]);return[...EM(i,t[0],t[1],t[2]),...s]}function ju(i,t,e=[0,0,0]){const n=t*Math.PI/180,s=Math.cos(n),r=Math.sin(n),o=i==="x"?[1,0,0,0,s,-r,0,r,s]:i==="y"?[s,0,r,0,1,0,-r,0,s]:[s,-r,0,r,s,0,0,0,1];return[e[0]-(o[0]*e[0]+o[1]*e[1]+o[2]*e[2]),e[1]-(o[3]*e[0]+o[4]*e[1]+o[5]*e[2]),e[2]-(o[6]*e[0]+o[7]*e[1]+o[8]*e[2]),...o]}const TM=i=>i*i*(3-2*i);function Qc(i){const t=i.match(/^0 !SNAPCAD_ANIM (.+)$/m);if(!t)return null;let e;try{e=JSON.parse(t[1])}catch{return null}const n=new Map;let s=null,r=null;for(const f of i.split(/\r?\n/)){const g=f.match(/^0\s+FILE\s+(.+?)\s*$/i);g?(s=g[1].toLowerCase(),n.set(s,[]),r??(r=s)):s&&n.get(s).push(f)}const o=new Map,a=[],l=(f,g,v,p)=>{p>20||n.get(f).forEach((m,y)=>{const x=m.trim().split(/\s+/);if(x[0]!=="1"||x.length<15)return;const _=f+"#"+y,C=x.slice(14).join(" ").replace(/\\/g,"/").toLowerCase(),T=+x[1],A=T===16?v:T;if(o.has(_)||o.set(_,{m:x.slice(2,14).map(Number),file:f,ref:C}),n.has(C))return l(C,[...g,_],A,p+1);const P=C.replace(/\.dat$/,"").replace(/\.ldr$/,""),b=Nt.parts.get(P)||Nt.parts.get("mpd~"+P);b&&a.push({id:b.id,color:A===16?7:A,chain:[...g,_]})})};l(r,[],16,0);const c=new Map;for(const f of e.joints)for(const[g,v]of o)if(v.file===f.file&&v.ref===f.ref){(c.get(g)||c.set(g,[]).get(g)).push(f);break}const u=f=>{const g=e.keys;if(f<=g[0].t)return g[0].v;if(f>=g.at(-1).t)return g.at(-1).v;let v=0;for(;g[v+1].t<f;)v++;const p=g[v],m=g[v+1],y=(f-p.t)/(m.t-p.t),x=m.lin?y:TM(y),_={};for(const C of Object.keys(m.v)){const T=p.v[C],A=m.v[C];/^(bud|show)/i.test(C)?_[C]=T:Array.isArray(A)?_[C]=A.map((P,b)=>((T==null?void 0:T[b])??P)+(P-((T==null?void 0:T[b])??P))*x):_[C]=(T??A)+(A-(T??A))*x}return _};return{anim:e,parts:a,frame:f=>{const g=u(f),v=new Map,p=new Map;for(const[m,y]of o){let x=y.m,_=!0;for(const C of c.get(m)||[]){const T=g[C.name];if(C.type==="rot")x=To(ju(C.axis,(C.sign||1)*T,C.pivot),y.m);else if(C.type==="drive")x=To([T[0],-(C.floor||0),T[1],1,0,0,0,1,0,0,0,1],ju("y",T[2],C.pivot));else if(C.type==="move"){const A=Array.isArray(T)?T:(C.dir||[1,0,0]).map(P=>P*T);x=To([A[0],A[1],A[2],1,0,0,0,1,0,0,0,1],x)}else C.type==="show"&&(_=T>.5)}v.set(m,x),p.set(m,_)}return a.map(m=>{let y=wM,x=!0;for(const _ of m.chain)y=To(y,v.get(_)),x=x&&p.get(_);return{id:m.id,color:m.color,m:y,visible:x}})},labelAt:f=>{const g=e.keys;let v=g[0].label;for(const p of g)p.t<=f+1e-6&&(v=p.label);return v},duration:e.duration,chapters:e.keys.filter((f,g,v)=>g===0||f.label!==v[g-1].label).map(f=>({t:f.t,label:f.label}))}}const Ps=64,Ds={levelup:{name:"Level Up",season:"2026–27",start:{w:11,l:20,h:15},expand:"During the match the robot may grow to an 11″ × 24″ footprint; height is unlimited.",field:"levelup",manual:"https://manuals.vex.com/iq/level-up/v2.2/game/",score:[["Bean Bag in a Floor Goal",1],["Bean Bag on an L1 Goal",3],["Bean Bag on an L2 Goal",6],["Bean Bag on an L3 Goal",12],["Yellow Bean Bag on an L4 Goal",16]],note:"Bean Bags score in their own colour’s goals or anywhere if yellow; only yellow scores on L4. A robot carries one Bean Bag at a time."},mixmatch:{name:"Mix & Match",season:"2025–26",start:{w:11,l:20,h:15},expand:"No horizontal expansion beyond 11″ × 20″ during the match; height is unlimited.",field:"mixmatch",manual:"https://events.vex.com/storage/game_manual/VEX_IQ_Robotics_Competition_2025-2026_Mix_Match/rules/index.html",score:[["Connected Pin",1],["Connected Beam",10],["2-colour Stack bonus",5],["3-colour Stack bonus",15],["Matching Goal bonus",10],["Standoff Goal bonus",10],["Cleared Starting Pin",2],["Robot touching Scoring Objects",2]],note:"Build Stacks of Pins and Beams and Place them in Goals. Beams count as any colour."},classic:{name:"General rules",season:"",start:{w:11,l:19,h:15},expand:"Check your season’s game manual for expansion limits.",field:"field68",score:[],note:""}};let hn=Ds.levelup.start;function bf(i){hn=(Ds[i]||Ds.levelup).start}const Yu=6,AM=/^228-2550-/i,CM=i=>i.game||/^(IQ Challenge|Plastic Sheet (IQ )?Challenge)/i.test(i.name);function Sf(i){return i.filter(t=>{if(AM.test(t.id))return!1;const e=Nt.parts.get(t.id.toLowerCase());return e&&!CM(e)})}const RM=/^228-2560(c01)?$/i,PM=/^228-2540(c0[123])?$/i,DM=/^228-2540c0[123]$/i,LM=/^228-2540c0[23]$/i,IM=/^228-2604$/i,UM=/^228-(3015|2621|3530)$/i,Zu=/^228-(3010|3011|3012|3014|2677(-1|c01)?)$/i,NM=/^(406-|vexh)/i;function wf(i){const t=Sf(i.parts),e=y=>t.filter(x=>y.test(x.id)).length,n={robot:t,checks:[],dims:null,box:null};if(!t.length)return n;const s=new Tn;t.forEach(y=>s.union(i.worldBox(y))),n.box=s;const r=s.getSize(new E),o=r.x/Ps,a=r.z/Ps,l=r.y/Ps,c=Math.min(o,a),u=Math.max(o,a);n.dims={w:o,l:a,h:l,small:c,big:u};const h=.05,d=c<=hn.w+h&&u<=hn.l+h&&l<=hn.h+h;n.checks.push({ok:d?"pass":"fail",title:"Starting size",detail:`${c.toFixed(1)}″ × ${u.toFixed(1)}″ × ${l.toFixed(1)}″ tall — limit ${hn.w}″ × ${hn.l}″ × ${hn.h}″`});const f=e(RM);n.checks.push({ok:f<=Yu?f?"pass":"warn":"fail",title:"Smart Motors",detail:`${f} of ${Yu} allowed${f?"":" — your robot cannot move without one"}`});const g=e(PM)+e(/^228-2540a$/i);n.checks.push({ok:g===1?"pass":g===0?"warn":"fail",title:"Robot Brain",detail:g===1?"Exactly one Brain":g===0?"No Brain yet — every robot needs one":`${g} Brains — only one is allowed`});const v=e(IM)+e(DM);n.checks.push({ok:v===1?"pass":v===0?"warn":"fail",title:"Battery",detail:v===1?"One Robot Battery":v===0?"No battery modelled":`${v} batteries — only one is allowed`});const p=e(UM)+e(LM);n.checks.push({ok:p>=1?"pass":"warn",title:"Radio",detail:p?"Radio fitted":"No radio modelled — needed to drive with the controller"});const m=e(NM);return m&&n.checks.push({ok:"fail",title:"Non-IQ parts",detail:`${m} HEXBUG VEX part${m>1?"s":""} — not legal in VIQRC`}),n.checks.push({ok:"info",title:"Sensors",detail:`${e(Zu)} sensor${e(Zu)===1?"":"s"} · ${t.length} robot parts`}),n}function mc(i,t){if(i.sizeBox&&(i.scene.remove(i.sizeBox),i.sizeBox=null),!t||!t.box){i.dirty=!0;return}const e=t.box,n=e.getCenter(new E),s=e.max.x-e.min.x>=e.max.z-e.min.z,r=(s?hn.l:hn.w)*Ps,o=(s?hn.w:hn.l)*Ps,a=hn.h*Ps,c=t.checks[0]&&t.checks[0].ok==="pass"?4054167:16735581,u=new Nn,h=new pe(r,a,o),d=new rt(h,new Ri({color:c,transparent:!0,opacity:.07,depthWrite:!1,side:un}));d.raycast=()=>{};const f=new Tr(new ef(h),new Qi({color:c,transparent:!0,opacity:.9}));f.raycast=()=>{},u.add(d,f),u.position.set(n.x,e.min.y+a/2,n.z),i.scene.add(u),i.sizeBox=u,i.dirty=!0}const hl=[{id:"teamwork",name:"Teamwork Challenge",secs:60,swap:!0},{id:"driver",name:"Driving Skills",secs:60},{id:"auton",name:"Autonomous Coding Skills",secs:60},{id:"practice",name:"Practice (2:00)",secs:120}];let _i;function Ao(i,t,e="square",n=.12){try{_i=_i||new(window.AudioContext||window.webkitAudioContext);const s=_i.createOscillator(),r=_i.createGain();s.type=e,s.frequency.value=i,r.gain.setValueAtTime(n,_i.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,_i.currentTime+t),s.connect(r).connect(_i.destination),s.start(),s.stop(_i.currentTime+t)}catch{}}function OM(i){let t=i.querySelector("#timer");if(t){t.hidden=!1;return}t=document.createElement("div"),t.id="timer",t.innerHTML=`<div class="trow"><select id="tmMode">${hl.map(f=>`<option value="${f.id}">${f.name}</option>`).join("")}</select><button class="tx" title="Close">✕</button></div>
    <div class="tdig" id="tmDig">1:00</div><div class="tmsg" id="tmMsg">Ready</div><div class="tbar"><i id="tmBar"></i></div>
    <div class="tbtns"><button class="big" id="tmGo">Start</button><button class="big alt" id="tmReset">Reset</button></div>`,i.append(t);const e=f=>t.querySelector(f);let n=hl[0],s=n.secs,r=!1,o=0,a=0,l=new Set;const c=f=>(f=Math.max(0,Math.ceil(f)),`${Math.floor(f/60)}:${String(f%60).padStart(2,"0")}`),u=()=>{e("#tmDig").textContent=c(s),e("#tmBar").style.width=100*s/n.secs+"%";const f=n.swap&&s<=35&&s>=25&&r;e("#tmMsg").textContent=s<=0?"Match over":f?"Switch drivers now!":r?n.name:"Ready",t.classList.toggle("swap",f),t.classList.toggle("end",s<=0),t.classList.toggle("low",s>0&&s<=10),e("#tmGo").textContent=r?"Pause":s<n.secs&&s>0?"Resume":"Start"},h=f=>{if(!r)return;const g=(f-o)/1e3;o=f,s-=g;const v=Math.ceil(s);if(n.swap&&v===35&&!l.has("swap")&&(l.add("swap"),Ao(660,.35,"triangle",.18)),v<=3&&v>=1&&!l.has(v)&&(l.add(v),Ao(880,.15)),s<=0){s=0,r=!1,Ao(220,1.1,"sawtooth",.16),u();return}u(),a=requestAnimationFrame(h)},d=()=>{r=!1,cancelAnimationFrame(a),s=n.secs,l=new Set,u()};e("#tmMode").onchange=f=>{n=hl.find(g=>g.id===f.target.value),d()},e("#tmGo").onclick=()=>{s<=0&&d(),r=!r,r&&(s===n.secs&&Ao(1320,.3,"square",.15),o=performance.now(),a=requestAnimationFrame(h)),u()},e("#tmReset").onclick=d,e(".tx").onclick=()=>{d(),t.hidden=!0},u()}const FM="snapcadplus",gc="projects";let kM=null;function BM(){return kM??(kM=new Promise((i,t)=>{const e=indexedDB.open(FM,1);e.onupgradeneeded=()=>{e.result.createObjectStore(gc,{keyPath:"id"}).createIndex("updated","updated")},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}))}async function la(i,t){const e=await BM();return new Promise((n,s)=>{const r=e.transaction(gc,i),o=r.objectStore(gc),a=t(o);r.oncomplete=()=>n((a==null?void 0:a.result)??a),r.onerror=()=>s(r.error)})}const Kc=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);async function Ef(){return(await la("readonly",t=>t.getAll())||[]).sort((t,e)=>e.updated-t.updated)}async function zM(i){return la("readonly",t=>t.get(i))}async function Zo(i){return la("readwrite",t=>t.put(i))}async function VM(i){return la("readwrite",t=>t.delete(i))}function GM(i){const t=Math.round((Date.now()-i)/1e3);if(t<10)return"just now";if(t<60)return t+" s ago";const e=Math.round(t/60);if(e<60)return e+" min ago";const n=Math.round(e/60);if(n<24)return n+" h ago";const s=Math.round(n/24);return s<7?s+(s===1?" day ago":" days ago"):new Date(i).toLocaleDateString()}const Qu={mm:1,millimeters:1,inches:25.4,in:25.4,cm:10,centimeters:10},Ku=4,ul=1.8,Ju=7.62,td=180,HM=4e3;function WM(i,t){const e=(i.match(/\.([\w]+)$/)||[,""])[1].toLowerCase();let n=null;try{const o=JSON.parse(t);o&&typeof o=="object"&&(n=o)}catch{}const s=[];if(n){for(const o of n.robotConfig||n.rconfig||[]){const a=Array.isArray(o.port)?o.port[0]:o.port;o.name&&s.push({name:o.name,port:+a||null,type:(o.deviceType||o.deviceClass||"").toLowerCase()})}if(typeof n.textContent=="string")return{lang:/cpp|c\+\+/.test(n.textLanguage||e)?"cpp":"python",code:n.textContent,devices:s,json:n};if(typeof n.workspace=="string")return{lang:"blocks",code:n.workspace,devices:s,json:n}}return/xml|blocks/.test(e)||/^\s*<xml/.test(t)?{lang:"blocks",code:t,devices:s,json:null}:/^(cpp|cc|c|h|hpp|iqcpp|v5cpp|ino)$/.test(e)?{lang:"cpp",code:t,devices:s,json:null}:/^(py|iqpython|v5python|python)$/.test(e)?{lang:"python",code:t,devices:s,json:null}:{lang:/#include|;\s*$|\bint\s+main\s*\(|\bvoid\s+\w+\s*\(/m.test(t)?"cpp":"python",code:t,devices:s,json:null}}const dl=i=>String(i||"").replace(/_/g,"").toLowerCase();function Jc(i){const t=[];let e=0,n="",s=null;for(const r of i){if(s){n+=r,r===s&&(s=null);continue}if(r==='"'||r==="'"){s=r,n+=r;continue}"([{".includes(r)&&e++,")]}".includes(r)&&e--,r===","&&e===0?(t.push(n.trim()),n=""):n+=r}return n.trim()&&t.push(n.trim()),t}function Tf(i,t){const e=i.match(/^\s*(?:[\w:<>]+\s+)?([A-Za-z_][\w.]*(?:\.[A-Za-z_]\w*)*)\s*\((.*)\)\s*;?\s*(?:#.*|\/\/.*)?$/);if(!e)return null;const n=e[1].replace(/::/g,".").split("."),s=n.pop();return{obj:n.join("."),method:s,args:Jc(e[2]),line:t}}function XM(i){const t=i.split(/\r?\n/),e={},n=o=>o.match(/^\s*/)[0].replace(/\t/g,"    ").length;function s(o,a){const l=[];for(;o<t.length;){const c=t[o],u=c.trim();if(!u||u.startsWith("#")){o++;continue}const h=n(c);if(h<=a)break;let d;if(d=u.match(/^def\s+(\w+)\s*\((.*)\)\s*:/)){const[g,v]=s(o+1,h);e[d[1]]={params:Jc(d[2]).map(p=>p.split("=")[0].trim()),body:g},o=v;continue}if(d=u.match(/^for\s+\w+\s+in\s+range\(\s*(?:(\d+)\s*,\s*)?(\d+)\s*\)\s*:/)){const[g,v]=s(o+1,h);l.push({loop:!0,times:+d[2]-(+d[1]||0),body:g,line:o+1}),o=v;continue}if(d=u.match(/^while\s+(.+):/)){const[g,v]=s(o+1,h);l.push({loop:!0,times:/true|1/i.test(d[1])?2:1,forever:/true|1/i.test(d[1]),body:g,line:o+1}),o=v;continue}if(/^(if|elif|else|try|except|with)\b.*:$/.test(u)){const[g,v]=s(o+1,h);l.push({loop:!0,times:/^(elif|else|except)/.test(u)?0:1,body:g,line:o+1}),o=v;continue}const f=Tf(u,o+1);f&&l.push(f),o++}return[l,o]}const[r]=s(0,-1);return{top:r,fns:e}}function $M(i){const e=i.replace(/\/\*[\s\S]*?\*\//g,l=>l.replace(/[^\n]/g," ")).split(/\r?\n/),n={},s=[];e.forEach((l,c)=>{const u=l.replace(/\/\/.*$/,"");let h="",d=0;for(const f of u){if(f==="("&&d++,f===")"&&(d=Math.max(0,d-1)),d>0&&f!=="("){h+=f;continue}f==="{"||f==="}"?(h.trim()&&s.push({s:h.trim(),line:c+1}),s.push({s:f,line:c+1}),h=""):f===";"?(s.push({s:h.trim(),line:c+1}),h=""):h+=f}h.trim()&&s.push({s:h.trim(),line:c+1,open:!0})});let r=0;function o(){var c;const l=[];for(;r<s.length;){const u=s[r];if(u.s==="}"){r++;break}if(u.s==="{"){r++,l.push({loop:!0,times:1,body:o(),line:u.line});continue}const h=u.s;let d;if(((c=s[r+1])==null?void 0:c.s)==="{"){r+=2;const g=o();if(d=h.match(/^(?:void|int|bool)\s+(\w+)\s*\((.*)\)$/)){n[d[1]]={params:Jc(d[2]).map(v=>v.trim().split(/\s+/).pop()).filter(v=>v&&v!=="void"),body:g};continue}if((d=h.match(/^repeat\s*\(\s*(\d+)\s*\)/))||(d=h.match(/^for\s*\(.*<\s*(\d+)\s*;/))){l.push({loop:!0,times:+d[1],body:g,line:u.line});continue}if(d=h.match(/^while\s*\((.*)\)$/)){const v=/true|1/.test(d[1]);l.push({loop:!0,times:v?2:1,forever:v,body:g,line:u.line});continue}l.push({loop:!0,times:/^else/.test(h)?0:1,body:g,line:u.line});continue}const f=Tf(h,u.line);f&&l.push(f),r++}return l}return{top:o(),fns:n}}function qM(i){var a;const t=new DOMParser().parseFromString(i,"text/xml"),e={},n=(l,c)=>[...l.children].filter(u=>u.tagName===c),s=l=>{const c=l.querySelector("field");return c?c.textContent:""};function r(l){const c=[];for(;l;){const u=l.getAttribute("type")||"",h={};for(const m of n(l,"field"))h[m.getAttribute("name")]=m.textContent;const d={};for(const m of n(l,"value"))d[m.getAttribute("name")]=s(m);const f=n(l,"statement")[0],g=f&&f.querySelector("block")?r(n(f,"block")[0]):[],v=jM(u,h,d,g);v&&c.push(v);const p=n(l,"next")[0];l=p?n(p,"block")[0]:null}return c}const o=[];for(const l of[...t.documentElement.children].filter(c=>c.tagName==="block")){const c=l.getAttribute("type")||"";if(/procedures_definition/.test(c)){const u=((a=l.querySelector("mutation"))==null?void 0:a.getAttribute("proccode"))||"fn",h=n(l,"next")[0];e[u.split(" ")[0]]={params:[],body:h?r(n(h,"block")[0]):[]};continue}if(/when_started|whenflagclicked|when_started/.test(c)){const u=n(l,"next")[0];u&&o.push(...r(n(u,"block")[0]))}}return{top:o,fns:e}}function jM(i,t,e,n){const s=i.toLowerCase(),r=(t.DIRECTION||t.TURNDIRECTION||"").toLowerCase(),o=(...a)=>a.map(l=>e[l]).find(l=>l!==void 0&&l!=="");return/repeat/.test(s)?{loop:!0,times:+o("TIMES","COUNT")||1,body:n}:/forever/.test(s)?{loop:!0,times:2,forever:!0,body:n}:/if/.test(s)&&n.length?{loop:!0,times:1,body:n}:/procedures_call/.test(s)?null:/drive_for/.test(s)?{obj:"drivetrain",method:"drive_for",args:[r.startsWith("rev")?"REVERSE":"FORWARD",o("DISTANCE","VALUE","NUM")||"0",t.UNITS||"MM"]}:/turn_for/.test(s)?{obj:"drivetrain",method:"turn_for",args:[r.startsWith("l")?"LEFT":"RIGHT",o("ANGLE","VALUE","NUM")||"0","DEGREES"]}:/turn_to_heading/.test(s)?{obj:"drivetrain",method:"turn_to_heading",args:[o("HEADING","ANGLE","VALUE")||"0","DEGREES"]}:/drivetrain_drive$|drivetrain_drive\b/.test(s)?{obj:"drivetrain",method:"drive",args:[r.startsWith("rev")?"REVERSE":"FORWARD"]}:/drivetrain_turn$/.test(s)?{obj:"drivetrain",method:"turn",args:[r.startsWith("l")?"LEFT":"RIGHT"]}:/stop_driving|drivetrain_stop/.test(s)?{obj:"drivetrain",method:"stop",args:[]}:/set_drive_velocity/.test(s)?{obj:"drivetrain",method:"set_drive_velocity",args:[o("VELOCITY","VALUE")||"50","PERCENT"]}:/set_turn_velocity/.test(s)?{obj:"drivetrain",method:"set_turn_velocity",args:[o("VELOCITY","VALUE")||"50","PERCENT"]}:/spin_for/.test(s)?{obj:t.MOTOR||"motor",method:"spin_for",args:[r.startsWith("rev")?"REVERSE":"FORWARD",o("VALUE","ANGLE","NUM")||"0",t.UNITS||"DEGREES"]}:/spin_to_position/.test(s)?{obj:t.MOTOR||"motor",method:"spin_to_position",args:[o("VALUE","ANGLE","POSITION")||"0",t.UNITS||"DEGREES"]}:/motion_spin$/.test(s)?{obj:t.MOTOR||"motor",method:"spin",args:[r.startsWith("rev")?"REVERSE":"FORWARD"]}:/stop_motor/.test(s)?{obj:t.MOTOR||"motor",method:"stop",args:[]}:/set_motor_velocity/.test(s)?{obj:t.MOTOR||"motor",method:"set_velocity",args:[o("VELOCITY","VALUE")||"50","PERCENT"]}:/control_wait$/.test(s)?{obj:"",method:"wait",args:[o("DURATION","VALUE")||"1","SECONDS"]}:/print/.test(s)?{obj:"brain.screen",method:"print",args:[JSON.stringify(o("DATA","TEXT","VALUE")||"")]}:{obj:"",method:"#"+i,args:[]}}function YM(i){const t=i.lang==="blocks"?qM(i.code):i.lang==="cpp"?$M(i.code):XM(i.code),{fns:e}=t,n=[],s=[],r=new Set,o={drive:0,motor:0,unknown:new Set};let a=0,l=0,c=0,u=0,h=50,d=50,f={},g=null,v=0,p=0;const m={},y=[{t:0,x:l,z:c,h:u,line:0,label:"Start"}],x=F=>F.map(B=>parseFloat(B)).filter(B=>!isNaN(B)),_=(F,B)=>F.some(H=>B.test(String(H))),C=F=>{if(!g)return;const B=a-v;if(B<=0){g=null;return}if(g.kind==="drive"){const H=B*h*Ku*g.dir,W=ed(u);l+=W[0]*H,c+=W[1]*H}else u+=-g.dir*B*d*ul;y.push({t:a,x:l,z:c,h:u,line:F,label:g.label}),g=null},T=F=>{const B=m[F];B&&(n.push({t0:B.since,t1:a,motor:F,line:B.line}),delete m[F])};function A(F,B,H={}){for(const W of F){if(++p>HM||a>td){r.add("Stopped after "+td+" s of simulated time.");return}if(W.loop){for(let it=0;it<W.times;it++)A(W.body,B+1,H);W.forever&&r.add(`A forever loop (line ${W.line}) is shown running twice.`);continue}const z=W.args.map(it=>it in H?H[it]:it),Y=dl(W.method),at=dl(W.obj),ut=x(z),Dt=/drivetrain|drive|chassis|smartdrive/.test(at)||!at&&/drivefor|turnfor|turntoheading/.test(Y),Gt=_(z,/wait\s*=\s*false|^false$/i),q=W.line||0,nt=`Line ${q}: ${W.obj?W.obj+".":""}${W.method}(${z.join(", ")})`;if(e[W.method]&&!W.obj&&B<12){const it=e[W.method],et={};it.params.forEach((vt,Mt)=>{z[Mt]!==void 0&&(et[vt]=z[Mt])}),A(it.body,B+1,et);continue}if(Y==="wait"||Y==="sleep"||Y==="waitms"){const it=ut[0]||0,et=_(z,/msec|ms/i)||Y==="waitms"?it/1e3:it;if(a+=et,y.push({t:a,x:l,z:c,h:u,line:q,label:g?g.label:nt}),g){const vt=g;C(q),g={...vt},v=a}continue}if(/print|printline|clearscreen|setcursor|newline/.test(Y)){/print/.test(Y)&&s.push({t:a,text:z.map(it=>it.replace(/^["']|["']$/g,"")).join(" "),line:q});continue}if(Dt){if(o.drive++,Y==="setdrivevelocity"||Y==="setvelocity"&&/drive/.test(at)){C(q),h=ut[0]||h;continue}if(Y==="setturnvelocity"){C(q),d=ut[0]||d;continue}if(Y==="drivefor"){C(q);const it=z.map(Lt=>dl(Lt)).find(Lt=>Qu[Lt])||"mm";let et=(ut[0]||0)*Qu[it];_(z,/reverse/i)&&(et=-et);const vt=Math.abs(et)/(h*Ku),Mt=ed(u);l+=Mt[0]*et,c+=Mt[1]*et,a+=Gt?.001:vt,y.push({t:Gt?a+vt:a,x:l,z:c,h:u,line:q,label:nt});continue}if(Y==="turnfor"){C(q);let it=ut[0]||0;_(z,/left/i)&&(it=-it);const et=Math.abs(it)/(d*ul);u-=it,a+=Gt?.001:et,y.push({t:Gt?a+et:a,x:l,z:c,h:u,line:q,label:nt});continue}if(Y==="turntoheading"||Y==="turntorotation"){C(q);let et=((-(ut[0]||0)-u)%360+540)%360-180;const vt=Math.abs(et)/(d*ul);u+=et,a+=vt,y.push({t:a,x:l,z:c,h:u,line:q,label:nt});continue}if(Y==="drive"){C(q),g={kind:"drive",dir:_(z,/reverse/i)?-1:1,label:nt},v=a;continue}if(Y==="turn"){C(q),g={kind:"turn",dir:_(z,/left/i)?-1:1,label:nt},v=a;continue}if(Y==="stop"){C(q);continue}continue}if(/^(spinfor|spintoposition|spin|stop|setvelocity|spinfortime)$/.test(Y)&&W.obj){o.motor++;const it=W.obj;if(Y==="setvelocity"){f[it]=ut[0]||50;continue}if(Y==="spin"){m[it]??(m[it]={since:a,line:q});continue}if(Y==="stop"){T(it);continue}const et=f[it]||50;let vt=ut[0]||0;_(z,/turns|rev\b|revolutions/i)&&(vt*=360),Y==="spinfortime"&&(vt=(ut[0]||0)*et*Ju);const Mt=Math.abs(vt)/(et*Ju);n.push({t0:a,t1:a+Mt,motor:it,line:q,label:nt}),Gt||(a+=Mt,y.push({t:a,x:l,z:c,h:u,line:q,label:nt}));continue}W.method.startsWith("#")?o.unknown.add(W.method.slice(1)):!/^(brain|controller|vexcode|calibrate|setheading|setrotation|resetposition|setposition|settimeout|setstopping|setmaxtorque|setturnthreshold|setturnconstant|seteveryone|init|main|vexcodeinit|print)$/.test(Y)&&!/^(motor|motorgroup|drivetrain|smartdrive|inertial|gyro|touchled|distance|optical|colorsensor|bumper|brain|controller|ports|competition|thread|event)$/i.test(Y)&&o.unknown.add(W.method)}}A(t.top,0),e.main&&!t.top.some(F=>F.method==="main")&&A(e.main.body,1),C(0);for(const F of Object.keys(m))T(F);const P=Math.max(.5,...y.map(F=>F.t),...n.map(F=>F.t1));!o.drive&&!o.motor&&r.add("No drivetrain or motor commands found — the simulator understands VEXcode commands like drive_for, turn_for, spin_for and wait."),o.unknown.size&&r.add("Skipped (not simulated): "+[...o.unknown].slice(0,8).join(", ")+(o.unknown.size>8?"…":"")),y.sort((F,B)=>F.t-B.t);const b=F=>{if(F<=y[0].t)return y[0];if(F>=y.at(-1).t)return y.at(-1);let B=0;for(;y[B+1].t<F;)B++;const H=y[B],W=y[B+1],z=(F-H.t)/Math.max(1e-6,W.t-H.t);return{x:H.x+(W.x-H.x)*z,z:H.z+(W.z-H.z)*z,h:H.h+(W.h-H.h)*z,line:W.line,label:W.label}},M=F=>n.filter(B=>F>=B.t0&&F<=B.t1).map(B=>B.motor),D=F=>{var z;const B=b(F),H=n.find(Y=>F>=Y.t0&&F<=Y.t1),W=s.filter(Y=>Y.t<=F+1e-6).at(-1);return(H&&H.label&&(!B.label||H.t0>(((z=y.find(Y=>Y.label===B.label))==null?void 0:z.t)??0)-1e-6)?H.label:B.label||"Start")+(W?`  ·  Brain: “${W.text}”`:"")},k=y.filter((F,B)=>B===0||F.label!==y[B-1].label).map(F=>({t:Math.max(0,F.t-.001),label:F.label})),V=[...new Set(n.map(F=>F.motor))];return{duration:P,poseAt:b,motorsAt:M,labelAt:D,chapters:k,warnings:[...r],motors:V,end:y.at(-1),steps:y.length-1+n.length}}function ed(i){const t=i*Math.PI/180;return[-Math.sin(t),-Math.cos(t)]}function nd(i,t,e,n=1){const r=t.h*Math.PI/180,o=Math.cos(r),a=Math.sin(r),l=t.x*2.52*n,c=t.z*2.52*n,u=[o,0,a,0,1,0,-a,0,o],h=e[0],d=e[2],f=h-(u[0]*h+u[2]*d)+l,g=d-(u[6]*h+u[8]*d)+c,v=[f,0,g,...u],p=i,m=v.slice(3),y=p.slice(3),x=[];for(let _=0;_<3;_++)for(let C=0;C<3;C++)x.push(m[_*3]*y[C]+m[_*3+1]*y[3+C]+m[_*3+2]*y[6+C]);return[m[0]*p[0]+m[1]*p[1]+m[2]*p[2]+v[0],m[3]*p[0]+m[4]*p[1]+m[5]*p[2]+v[1],m[6]*p[0]+m[7]*p[1]+m[8]*p[2]+v[2],...x]}function ZM(i,t){if(i.json){const n={...i.json};return i.lang==="blocks"?n.workspace=t:n.textContent=t,{text:JSON.stringify(n),ext:i.lang==="blocks"?"iqblocks":i.lang==="cpp"?"iqcpp":"iqpython"}}const e=i.lang==="cpp"?"cpp":"python";return{text:JSON.stringify({mode:"Text",hardwareTarget:"brain",textContent:t,textLanguage:e,robotConfig:[],slot:1,platform:"IQ",sdkVersion:"20230818.11.00.00",appVersion:"4.68.1",minVersion:"4.60.0",fileFormat:"2.0.0",targetBrainGen:"Second",v5SoundsEnabled:!1,target:"Physical"}),ext:e==="cpp"?"iqcpp":"iqpython"}}function id(i,t){var r,o;const e=((r=t.find(a=>/left/i.test(a.name)))==null?void 0:r.port)||1,n=((o=t.find(a=>/right/i.test(a.name)))==null?void 0:o.port)||6,s=t.filter(a=>a.kind==="motor"&&!/left|right/i.test(a.name));return i==="cpp"?`#include "vex.h"
using namespace vex;
brain Brain;
motor LeftMotor = motor(PORT${e}, false);
motor RightMotor = motor(PORT${n}, true);
drivetrain Drivetrain = drivetrain(LeftMotor, RightMotor, 200, 173, 76, mm, 1);
${s.map(a=>`motor ${a.name} = motor(PORT${a.port}, false);`).join(`
`)}

int main() {
  Drivetrain.setDriveVelocity(50, percent);
  repeat(4) {
    Drivetrain.driveFor(forward, 300, mm);
    Drivetrain.turnFor(right, 90, degrees);
  }
${s.slice(0,1).map(a=>`  ${a.name}.spinFor(forward, 90, degrees);
  wait(0.5, seconds);
  ${a.name}.spinFor(reverse, 90, degrees);`).join(`
`)}
  Brain.Screen.print("Done!");
}
`:`#region VEXcode Generated Robot Configuration
from vex import *
brain = Brain()
left_motor = Motor(Ports.PORT${e}, False)
right_motor = Motor(Ports.PORT${n}, True)
drivetrain = DriveTrain(left_motor, right_motor, 200, 173, 76, MM, 1)
${s.map(a=>`${a.name.replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase()} = Motor(Ports.PORT${a.port}, False)`).join(`
`)}
#endregion VEXcode Generated Robot Configuration

drivetrain.set_drive_velocity(50, PERCENT)
for i in range(4):
    drivetrain.drive_for(FORWARD, 300, MM)
    drivetrain.turn_for(RIGHT, 90, DEGREES)
${s.slice(0,1).map(a=>{const l=a.name.replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return`${l}.spin_for(FORWARD, 90, DEGREES)
wait(0.5, SECONDS)
${l}.spin_for(REVERSE, 90, DEGREES)`}).join(`
`)}
brain.screen.print("Done!")
`}const QM=new At().makeRotationX(Math.PI),KM={"228-2540":"brain","228-2540c01":"brain","228-2540c02":"brain","228-2540c03":"brain","228-2560":"motor","228-2560c01":"motor","228-3010":"touch","228-3011":"distance","228-3012":"color","228-3014":"gyro","228-2677":"bumper","228-2677-1":"bumper","228-2677c01":"bumper"},lr={motor:"Smart Motor",touch:"Touch LED",distance:"Distance Sensor",color:"Color Sensor",gyro:"Gyro Sensor",bumper:"Bumper Switch"},JM={motor:"Motor",touch:"TouchLED",distance:"Distance",color:"Color",gyro:"Gyro",bumper:"Bumper"},sd={touch:[2,3,5,8],color:[3,5,9,2],gyro:[4,8,2,5],distance:[7,8,9,3],bumper:[8,9,2,5],motor:[10,4,11,5,12,9,3,2,7,8]},tb={motor:[0,62,92],touch:[0,-24,32],distance:[0,-24,32],color:[0,-24,32],gyro:[0,-24,32],bumper:[0,-20,33]},eb=i=>KM[String(i).toLowerCase()]||null,Kn=(i,t)=>new E(...t).applyMatrix4(QM.clone().multiply(i.mat));function th(i){const t=[],e=[];for(const n of i){const s=eb(n.id);s==="brain"?t.push(n):s&&e.push({p:n,kind:s})}return{brain:t[0]||null,brains:t,devices:e}}function Af(i){const{brains:t,devices:e}=th(i),n=t.map(s=>({brain:s,c:Kn(s,[0,0,0]),devices:[]}));for(const s of e){if(!n.length)break;const r=Kn(s.p,[0,0,0]);let o=n[0],a=1/0;for(const l of n){const c=l.c.distanceToSquared(r);c<a&&(a=c,o=l)}o.devices.push(s)}return n}function nb(i,t){const e=t<=6?-1:1,n=(t-1)%6;return Kn(i,[-100+n*40,-34,e*98])}function Cf(i,t,{reset:e=!1}={}){const n=Af(i);if(!n.length)return{wiring:t,added:0,brain:null};const s=new Map;let r=0;for(const o of n){const a=ib(o.brain,o.devices,t,e);for(const[l,c]of a.out)s.set(l,c);r+=a.added}return{wiring:s,added:r,brain:n[0].brain}}function ib(i,t,e,n){const s=new Map(n?[]:[...e].filter(([v])=>t.some(p=>p.p.uid===v))),r=new Set([...s.values()].map(v=>v.port)),o=Kn(i,[0,0,0]),a=t.filter(v=>v.kind==="motor"&&!s.has(v.p.uid)).map(v=>({...v,w:Kn(v.p,[0,60,24])})),l=a.filter(v=>v.w.y<Math.min(...a.map(p=>p.w.y))+50),c=l.filter(v=>v.w.x>o.x+20).sort((v,p)=>p.w.x-v.w.x)[0],u=l.filter(v=>v.w.x<o.x-20).sort((v,p)=>v.w.x-p.w.x)[0],h=(v,p,m)=>{const y=p.find(x=>!r.has(x))??[...Array(12)].map((x,_)=>_+1).find(x=>!r.has(x));y&&(r.add(y),s.set(v.p.uid,{port:y,name:m||JM[v.kind]+y}))};c&&u&&(r.has(1)||h(c,[1],"LeftMotor"),r.has(6)||h(u,[6],"RightMotor"));const d=t.filter(v=>!s.has(v.p.uid)).sort((v,p)=>Kn(p.p,[0,0,0]).y-Kn(v.p,[0,0,0]).y),f=d.filter(v=>v.kind==="motor");f.forEach((v,p)=>h(v,sd.motor,p===0&&f.length>=1?(f.length===1,"ArmMotor"):p===1?"ClawMotor":null));for(const v of d.filter(p=>p.kind!=="motor"))h(v,sd[v.kind]||[],null);const g=s.size-(n?0:[...e].filter(([v])=>t.some(p=>p.p.uid===v)).length);return{out:s,added:g}}function sb(i,t){const e=document.createElement("canvas");e.width=e.height=96;const n=e.getContext("2d");n.fillStyle=t,n.beginPath(),n.arc(48,48,44,0,Math.PI*2),n.fill(),n.lineWidth=6,n.strokeStyle="#fff",n.stroke(),n.fillStyle="#fff",n.font="bold 50px -apple-system, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,48,52);const s=new Qd(e);s.colorSpace=Re;const r=new ox(new jd({map:s,depthTest:!1,transparent:!0}));return r.scale.set(26,26,1),r.renderOrder=10,r}const rb=new Ai({color:1776929,roughness:.55,metalness:.05}),ob=new Ai({color:14278115,roughness:.4});function ab(i,t,e,{highlight:n=null}={}){var r;i.clear();const s=[];for(const{brain:o,devices:a}of Af(t)){const l={};for(const h of a){const d=e.get(h.p.uid);d&&(l[r=d.port]||(l[r]=[])).push(h.p.uid)}const c=Object.entries(l).filter(([,h])=>h.length>1).map(([h])=>+h);s.push(...c.filter(h=>!s.includes(h)));const u=Kn(o,[0,0,0]);for(const h of a){const d=e.get(h.p.uid);if(!d)continue;const f=c.includes(d.port),g=nb(o,d.port),v=Kn(h.p,tb[h.kind]||[0,0,0]),p=g.clone().sub(u).setY(0).normalize(),m=28+g.distanceTo(v)*.18,y=Math.max(g.y,v.y)+m,x=[g,g.clone().addScaledVector(p,22).setY(g.y+10),new E((g.x+v.x)/2,y,(g.z+v.z)/2),v.clone().setY(v.y+22),v],_=new Jd(x,!1,"centripetal"),C=n===h.p.uid?new Ai({color:3116287,roughness:.4,emissive:666202}):f?new Ai({color:13644844,roughness:.5}):rb;i.add(new rt(new Hc(_,48,3.2,8,!1),C));for(const A of[g,v]){const P=new rt(new pe(9,9,9),ob);P.position.copy(A),i.add(P)}const T=sb(String(d.port),f?"#d0342c":h.kind==="motor"?"#2f7fe0":"#1f9d63");T.position.copy(v).add(new E(0,30,0)),i.add(T)}}return{problems:s}}function lb(i,t){const e={};return i.forEach((n,s)=>{const r=t.get(n.uid);r&&(e[s]=r)}),e}function cb(i,t){const e=new Map;for(const[n,s]of Object.entries(t||{})){const r=i[+n];r&&s&&s.port&&e.set(r.uid,{port:+s.port,name:String(s.name||"Device"+s.port)})}return e}const Tt=(i,t=document)=>t.querySelector(i),wn=window.snapcadDesktop||null,Rf="A better version of something available — why not use our tools?",hb="https://github.com/snapcadplus/snapcadplus.github.io/releases/latest",ub=/Mac/i.test(navigator.platform),tn=ub?"⌘":"Ctrl",j={game:localStorage.getItem("snapcadplus.game")||"levelup",calc:{},cat:"All",q:"",color:Oy,name:"My robot",showBox:!1,pid:null,created:0,everSaved:!1,rigText:null,thumbAt:0,wiring:new Map,program:null,front:1,showWires:!0,autoWire:!0,wireProblems:[],team:(()=>{try{return JSON.parse(localStorage.getItem("snapcadplus.team"))||{}}catch{return{}}})()};let L,rd,rn,fl=!1;const ft=(i,t={},...e)=>{const n=Object.assign(document.createElement(i),t);return e.flat().forEach(s=>n.append(s)),n};function Me(i){const t=Tt("#toast");t.textContent=i,t.classList.add("show"),clearTimeout(rd),rd=setTimeout(()=>t.classList.remove("show"),2400)}function De(i,t,e,n,s=""){const r=ft("button",{className:"tb "+s,title:e});return r.innerHTML=Zt(i)+(t?`<span>${t}</span>`:""),r.onclick=n,r}function zs(i,{narrow:t=!1,locked:e=!1}={}){const n=Tt("#modal");n.hidden=!1,n.innerHTML=`<div class="dlg ${t?"narrow":""}">${i}</div>`,n.onclick=r=>{r.target===n&&!e&&ii()};const s=n.querySelector(".x");return s&&(s.onclick=ii),n.firstElementChild}function ii(){window.__slideNav=null,Tt("#modal").hidden=!0,Tt("#modal").innerHTML=""}const db=(i,t,e="text/plain")=>{const n=t instanceof Blob?t:new Blob([t],{type:e}),s=ft("a",{href:URL.createObjectURL(n),download:i});document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),4e3)};let Ss,Ls,zi;function fb(){Ss=new Fc({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Ss.setSize(220,220,!1),Ss.outputColorSpace=Re,Ls=new oa,zi=new qe(28,1,1,5e4),$c(Ss,Ls,{exposure:.9}),qc(Ls)}const od=new At().makeRotationX(Math.PI);function Pf(i){const t=new Nn,e=new Tn;for(const{obj:o,mat:a,id:l}of i){o.matrix.copy(od.clone().multiply(a)),o.matrixWorldNeedsUpdate=!0,t.add(o);const c=Bs(l);c&&e.union(c.clone().applyMatrix4(od.clone().multiply(a)))}Ls.add(t),t.updateMatrixWorld(!0);const n=e.getBoundingSphere(new Hs),s=n.radius/Math.sin(Si.degToRad(14))*1.08;zi.position.copy(n.center).add(new E(1,.8,1.2).normalize().multiplyScalar(s)),zi.lookAt(n.center),zi.near=s*.05,zi.far=s*4,zi.updateProjectionMatrix(),Ss.render(Ls,zi);const r=Ss.domElement.toDataURL("image/png");return Ls.remove(t),r}const pl=new Map;function Df(i,t=7){const e=i+"|"+t;if(pl.has(e))return pl.get(e);const n=Pr(i,t),s=Pf([{obj:n,mat:new At,id:i}]);return pl.set(e,s),s}const ko=[];let vc=!1;function pb(i){ko.push(i),vc||(vc=!0,setTimeout(Lf,0))}function Lf(){const i=performance.now();for(;ko.length&&performance.now()-i<12;)try{ko.shift()()}catch(t){console.warn(t)}ko.length?setTimeout(Lf,0):vc=!1}const If=new IntersectionObserver(i=>{for(const t of i)if(t.isIntersecting){If.unobserve(t.target);const e=t.target.dataset.id;pb(()=>{t.target.querySelector(".th").style.backgroundImage=`url(${Df(e)})`})}},{root:null,rootMargin:"200px"});function Uf(){const i=Tt("#cats");i.innerHTML="";for(const t of Iy){const e=ft("button",{className:"chip"+(j.cat===t?" on":""),textContent:t});e.onclick=()=>{j.cat=t,Uf(),Bo()},i.append(e)}}function Bo(){const i=Tt("#partGrid");i.innerHTML="";const t=j.q.trim().toLowerCase().split(/\s+/).filter(Boolean),e=j.q.trim().toLowerCase(),n=r=>r.name.toLowerCase()===e?0:r.name.toLowerCase().startsWith(e)?1:r.name.toLowerCase().includes(e)?2:3,s=Nt.list.filter(r=>(j.cat==="All"||r.cat===j.cat)&&t.every(o=>r.key.includes(o)));if(e&&s.sort((r,o)=>n(r)-n(o)),!s.length){i.append(ft("div",{className:"empty",textContent:"No parts match."}));return}for(const r of s){const o=ft("button",{className:"card"+(L.placing&&L.placing.id===r.id?" on":""),title:r.name+" — click, then click the grid to place"});o.dataset.id=r.id,o.innerHTML=`<div class="th"></div><span>${r.name}</span>`,o.onclick=()=>{L.setMode("select"),L.startPlacing(r.id,j.color),Me("Click the grid to place · Esc to stop")},i.append(o),If.observe(o)}}function mb(){const i=Tt("#fileBtns");i.append(De("home","Home","All your saved robots",Sr)),i.append(De("new","New",`New model (${tn}+N)`,ih),De("template","Templates","Start from a template",Ff),De("folder","Open",`Open .ldr / .mpd (${tn}+O)`,nh),De("save","Save",`Save .ldr (${tn}+S)`,Of)),Tt("#collabBtns").append(De("plug","Wires","Connect the Brain to motors and sensors (auto-wires for you)",()=>Kf("wires")),De("code","Code","Load any program and run it on the robot",Qf));const t=De("users","Collaborate","Build together live — share a room code",ea);t.id="collabBtn",Tt("#collabBtns").append(t),Tt("#slidesBtn").append(De("slides","Generate slides","Make step-by-step build instruction slides from this model",Hf,"cta"));const e=Tt("#historyBtns"),n=De("undo","",`Undo (${tn}+Z)`,()=>L.undo(),"icon"),s=De("redo","",`Redo (${tn}+Shift+Z)`,()=>L.redo(),"icon");e.append(n,s),L.on("history",()=>{n.disabled=!L.undoStack.length,s.disabled=!L.redoStack.length}),n.disabled=s.disabled=!0;const r=Tt("#toolBtns"),o=[["select","cursor","Select","Select & drag parts (Q)"],["move","move","Move","Show move arrows (W)"],["rotate","rotate","Rotate","Show rotate rings (E)"],["resize","resize","Resize","Show resize handles — drag a cube to stretch, the centre to resize evenly (T)"]],a={};for(const[f,g,v,p]of o)a[f]=De(g,v,p,()=>L.setMode(f)),r.append(a[f]);L.on("mode",f=>{for(const g in a)a[g].classList.toggle("on",g===f);ca()}),a.select.classList.add("on");const l=Tt("#viewBtns"),c=ft("select",{title:"Camera view (1–4)",className:"viewsel"});c.innerHTML='<option value="">View…</option><option value="iso">Iso (1)</option><option value="top">Top (2)</option><option value="front">Front (3)</option><option value="right">Side (4)</option><option value="back">Back</option><option value="bottom">Bottom</option>',c.onchange=()=>{c.value&&L.setView(c.value),c.value="",c.blur()},l.append(ft("label",{className:"sel"},c)),l.append(De("fit","","Zoom to fit (F)",()=>L.focus(),"icon"));const u=Tt("#miscBtns"),h=De("eye","Outlines","Toggle black CAD outlines",()=>{h.classList.toggle("on"),L.setEdges(h.classList.contains("on"))}),d=De("sun","Realistic","Realistic lighting: soft shadows and ambient occlusion (turn off on slower computers)",()=>{d.classList.toggle("on"),L.setRealistic(d.classList.contains("on"))});if(d.classList.toggle("on",L.realistic),u.append(d,h,De("camera","","Save picture (PNG)",_b,"icon"),De("help","","Controls & help (?)",Xf,"icon")),!wn){const f=ft("a",{className:"tb",href:hb,target:"_blank",rel:"noopener",title:"Download SnapCAD+ for Mac, Windows or Linux — works offline"});f.innerHTML=Zt("down")+"<span>Desktop app</span>",f.style.textDecoration="none",u.append(f)}Tt("#gridSel").onchange=f=>L.setGrid(+f.target.value),Tt("#rotSel").onchange=f=>L.setRotSnap(+f.target.value)}function ml(i,t){const e=ft("div",{className:"swatches"}),n=Object.keys(Nt.colors).map(Number).sort((s,r)=>(Nt.colors[s].a<1)-(Nt.colors[r].a<1)||s-r);for(const s of n){const r=ni(s),o=ft("button",{className:"sw"+(s===i?" on":""),title:r.name});o.style.background=r.hex,r.alpha<1&&(o.style.opacity=".7"),o.onclick=()=>t(s),e.append(o)}return e}const xs=(i,t,e)=>{const n=ft("button",{className:"btn",title:t});return n.innerHTML=Zt(i),n.onclick=e,n};function eh(){const i=Tt("#inspect");i.innerHTML="";const t=L.selected(),e=L.placing;if(e){const d=Nt.parts.get(e.id.toLowerCase());i.append(ft("div",{},ft("div",{className:"insp-title",textContent:d.name}),ft("div",{className:"insp-sub",textContent:"Placing — click the grid or another part"}))),i.append(ft("div",{},ft("div",{className:"label",textContent:"Colour"}),ml(e.color,f=>{j.color=f,L.setColor(f)}))),i.append(ad(),(()=>{const f=ft("button",{className:"btn wide",textContent:"Done placing (Esc)"});return f.onclick=()=>L.cancelPlacing(),f})());return}if(!t.length){i.append(ft("div",{},ft("div",{className:"insp-title",textContent:L.parts.length?`${L.parts.length} part${L.parts.length>1?"s":""} in your model`:"Empty model"}),ft("div",{className:"insp-sub",textContent:L.parts.length?"Click a part to select it.":"Pick a part on the left to start building."}))),i.append(ft("div",{},ft("div",{className:"label",textContent:"Colour for new parts"}),ml(j.color,f=>{j.color=f,eh()})));const d=ft("div",{className:"tipbox"});d.innerHTML='<b>Quick controls</b><br><span class="kbd">Click</span> a part to select · <span class="kbd">Shift</span>+click adds<br><span class="kbd">Drag</span> a part to move it<br><span class="kbd">Shift</span>+drag lifts it up/down<br><span class="kbd">R</span> turn · <span class="kbd">X</span>/<span class="kbd">Z</span> tilt<br>Drag empty space to orbit · right-drag pans<br>Press <span class="kbd">?</span> for everything',i.append(d);return}const n=t.every(d=>d.color===t[0].color)?t[0].color:null,s=t.length===1?Nt.parts.get(t[0].id.toLowerCase()).name:`${t.length} parts selected`;i.append(ft("div",{},ft("div",{className:"insp-title",textContent:s}),ft("div",{className:"insp-sub",textContent:t.length===1?t[0].id:"Shift+click to add or remove"}))),i.append(ft("div",{},ft("div",{className:"label",textContent:"Colour"}),ml(n,d=>L.setColor(d)))),i.append(ad(),gb(t));const r=ft("div",{},ft("div",{className:"label",textContent:"Nudge"})),o=ft("div",{className:"dpad"}),a=()=>L.grid,l=(d,f,g)=>()=>{const v=a();L.nudge(d*v,f*v,g*v)},c=(d,f)=>()=>{const g=a(),v=Nf();L.nudge((d*v.fx+f*-v.fz)*g,0,(d*v.fz+f*v.fx)*g)};o.append(xs("up","Up (PageUp)",l(0,1,0)),xs("arrow-up","Away (↑)",c(1,0)),xs("down","Down (PageDown)",l(0,-1,0)),xs("arrow-left","Left (←)",c(0,-1)),xs("arrow-down","Toward (↓)",c(-1,0)),xs("arrow-right","Right (→)",c(0,1))),r.append(o),i.append(r);const u=ft("div",{className:"btnrow"}),h=(d,f,g,v="")=>{const p=ft("button",{className:"btn "+v,title:f});return p.innerHTML=Zt(d)+f,p.onclick=g,p};u.append(h("copy","Duplicate",()=>L.duplicateSel()),h("fit","Focus",()=>L.focus()),h("trash","Delete",()=>L.deleteSel(),"danger")),i.append(u)}function ad(){const i=()=>L.rotSnap,t=ft("div",{},ft("div",{className:"label",textContent:"Turn & tilt"})),e=ft("div",{className:"btnrow"}),n=(s,r,o)=>{const a=ft("button",{className:"btn",title:r});return a.innerHTML=s,a.onclick=o,a};return e.append(n(Zt("rotate")+"Turn","Turn left/right around the up axis (R)",()=>L.rotateSel("y",i())),n("Tilt X","Tilt forward (X)",()=>L.rotateSel("x",i())),n("Tilt Z","Tilt sideways (Z)",()=>L.rotateSel("z",i()))),t.append(e),t}function gb(i){const t=i.every(o=>Math.abs(L.sizeOf(o)-L.sizeOf(i[0]))<.001),e=i.some(o=>Math.abs(L.sizeOf(o)-1)>.001||L.isStretched(o)),n=ft("div",{},ft("div",{className:"label",textContent:"Size"+(t?` · ${Math.round(L.sizeOf(i[0])*100)}%`:"")+(i.some(o=>L.isStretched(o))?" · stretched":"")})),s=ft("div",{className:"btnrow"}),r=(o,a,l,c)=>{const u=ft("button",{className:"btn",title:a});return u.innerHTML=o,u.onclick=l,u.disabled=!!c,u};return s.append(r("− Smaller","Make it smaller ([)",()=>L.scaleSel(.8)),r("+ Bigger","Make it bigger (])",()=>L.scaleSel(1.25)),r("Real size","Back to the real VEX size",()=>L.resetSizeSel(),!e)),n.append(s),e&&n.append(ft("div",{className:"insp-sub",textContent:"Resized parts are not real VEX sizes — great for mock-ups and signs."})),n}function Nf(){const i=L.camera.getWorldDirection(new E);return Math.abs(i.x)>Math.abs(i.z)?{fx:Math.sign(i.x),fz:0}:{fx:0,fz:Math.sign(i.z)}}function Qo(){const i=Tt("#bom");i.innerHTML="";const t=new Map;for(const n of L.parts)t.set(n.id,(t.get(n.id)||0)+1);i.append(ft("div",{className:"insp-title",textContent:`${L.parts.length} parts · ${t.size} unique`}));const e=[...t].sort((n,s)=>s[1]-n[1]);e.length||i.append(ft("div",{className:"insp-sub",textContent:"Your parts list appears here as you build."}));for(const[n,s]of e){const r=ft("div",{className:"bomrow",title:"Click to select these"});r.innerHTML=`<b>${s}×</b><span>${Nt.parts.get(n.toLowerCase()).name}</span>`,r.onclick=()=>L.select(L.parts.filter(o=>o.id===n).map(o=>o.uid)),i.append(r)}if(e.length){const n=ft("button",{className:"btn wide",textContent:"Export parts list (CSV)"});n.onclick=vb,i.append(n)}}function vb(){const i=new Map;for(const e of L.parts)i.set(e.id,(i.get(e.id)||0)+1);const t=`Quantity,Part number,Name
`+[...i].map(([e,n])=>`${n},${e},"${Nt.parts.get(e.toLowerCase()).name}"`).join(`
`);Vs(`${j.name}-parts.csv`,t,"text/csv")}function ca(){const i=Tt("#hint"),t=e=>`<kbd>${e}</kbd>`;L.placing?i.innerHTML=`${t("Click")} place · ${t("R")} turn · ${t("X")} ${t("Z")} tilt · ${t("Esc")} done`:L.sel.size?i.innerHTML=L.mode==="select"?`${t("Drag")} move · ${t("Shift")}+drag lift · ${t("R")} turn · ${t("Del")} delete · ${t(tn+"+D")} duplicate`:L.mode==="resize"?`Drag a cube to stretch · drag the centre to resize evenly · ${t("[")} ${t("]")} smaller/bigger · ${t("Q")} back to select`:`Drag the arrows or rings · ${t("Q")} back to select`:i.innerHTML=L.parts.length?`${t("Click")} select · ${t("Drag")} orbit · ${t("Right-drag")} pan · ${t("Scroll")} zoom`:`Pick a part on the left, then ${t("click")} the grid to place it`}async function Vs(i,t,e){wn?await wn.saveFile(i,t):db(i,t,e)}async function Of(){const i=Qe&&j.rigText?j.rigText:jf(),t=j.name.replace(/[^\w\-]+/g,"_")+(/^0 FILE/m.test(i)?".mpd":".ldr");await Vs(t,i,"text/plain"),Me("Saved "+t)}function _c(i,t){da((t||"Imported").replace(/\.(ldr|mpd)$/i,"")),j.wiring=new Map,j.program=null;const e=Qc(i);if(e)return j.rigText=i,ua(e,(t||"Animation").replace(/\.(ldr|mpd)$/i,"")),j.name=(t||"Animation").replace(/\.(ldr|mpd)$/i,""),L.setView("iso"),!0;si();const n=Dr(i);return n.parts.length?(L.loadData(n.parts),j.name=(t||"Imported").replace(/\.(ldr|mpd)$/i,""),Yf(i),On(!0),Me(n.missing.length?`Opened ${n.parts.length} parts (${n.missing.length} unknown parts skipped)`:`Opened ${n.parts.length} parts`),!0):(Me("No VEX IQ parts found in that file"),!1)}async function nh(){if(wn){const t=await wn.openFile();t&&_c(t.text,t.name);return}const i=Tt("#fileIn");i.value="",i.onchange=async()=>{const t=i.files[0];t&&_c(await t.text(),t.name)},i.click()}function _b(){const i=L.screenshot();wn?wn.saveImage(j.name+".png",i):ft("a",{href:i,download:j.name+".png"}).click(),Me("Picture saved")}function ih(){si(),da("My robot"),j.wiring=new Map,j.program=null,L.loadData([],{fit:!1}),L.setView("iso"),fa(!0),Me("New robot — it saves itself as you build")}let Ko;async function Ff(i=!1){const t=[...new Set(jn.map(c=>c.cat))],e=c=>`<div class="tcard" role="button" tabindex="0" data-id="${c.id}"><div class="tt">${c.icon||""}</div><b>${c.name}</b><small>${c.desc}</small>${c.id==="blank"?"":`<button class="tadd" title="${c.field?"Put this field under your current model":"Add to your current model instead of replacing it"}">${Zt("plus")}${c.field?"Add under robot":"Add to model"}</button>`}</div>`,n=`<input id="tSearch" class="field" placeholder="Search ${jn.length} templates — try “claw”, “frame”, “level up”…" autocomplete="off" style="margin-bottom:6px"/>`+t.map(c=>`<section class="tsec"><div class="sechead">${c} <small>${jn.filter(u=>u.cat===c).length}</small></div><div class="tgrid">${jn.filter(u=>u.cat===c).map(e).join("")}</div></section>`).join(""),s=zs(`<header><img src="logo.png" alt=""/><h2>${i?"Welcome to SnapCAD+":"Templates"}</h2><button class="x">✕</button></header><div class="body">${i?'<p class="slogan">'+Rf+'</p><p class="lockp" style="margin:0 0 6px">Start from a template or a blank studio. Everything is built from the official VEX IQ parts library. Use <b>Add to model</b> to drop an assembly or a competition field into what you already have.</p>':""}${n}</div>`),r=s.querySelector("#tSearch");r.oninput=()=>{const c=r.value.trim().toLowerCase().split(/\s+/).filter(Boolean);s.querySelectorAll(".tsec").forEach(u=>{let h=!1;u.querySelectorAll(".tcard").forEach(d=>{const f=jn.find(v=>v.id===d.dataset.id),g=c.every(v=>(f.name+" "+f.desc+" "+f.cat).toLowerCase().includes(v));d.hidden=!g,h||(h=g)}),u.hidden=!h})},i||setTimeout(()=>r.focus(),50);const o=[];s.querySelectorAll(".tcard").forEach(c=>{const u=jn.find(d=>d.id===c.dataset.id);c.onclick=async d=>{d.target.closest(".tadd")||(ii(),await Vf(u))},c.onkeydown=d=>{d.key==="Enter"&&c.click()};const h=c.querySelector(".tadd");h&&(h.onclick=async()=>{ii(),await Gf(u)}),!u.icon&&o.push(c)});let a=Promise.resolve();const l=new IntersectionObserver(c=>{for(const u of c)if(u.isIntersecting){l.unobserve(u.target);const h=jn.find(d=>d.id===u.target.dataset.id);a=a.then(()=>new Promise(d=>setTimeout(d,20))).then(()=>{if(!Tt("#modal").hidden)return bb(h,u.target.querySelector(".tt"))})}},{root:s.querySelector(".body"),rootMargin:"300px"});o.forEach(c=>l.observe(c))}const ha=i=>new At().set(i[3],i[4],i[5],i[0],i[6],i[7],i[8],i[1],i[9],i[10],i[11],i[2],0,0,0,1),kf=i=>{const t=i.elements;return[t[12],t[13],t[14],t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]]};function Is(i){const t=new Tn;for(const e of i){const n=Bs(e.id);n&&t.union(n.applyMatrix4(ha(e.m)))}return t}const Jo=(i,t,e,n)=>i.map(s=>({...s,m:[s.m[0]+t,s.m[1]+e,s.m[2]+n,...s.m.slice(3)]}));function Bf(i,t){if(!t)return i;const e=new At().makeRotationY(Si.degToRad(t));return i.map(n=>({...n,m:kf(e.clone().multiply(ha(n.m)))}))}function ta(i){const t=Is(i);return t.isEmpty()?i:Jo(i,-(t.min.x+t.max.x)/2,-t.max.y,-(t.min.z+t.max.z)/2)}const xb=/^228-2550-(100|001)$/i;function xc(i){const t=i.filter(r=>xb.test(r.id));if(!t.length)return null;const e=Is(t),n=e.max.x-e.min.x,s=e.max.z-e.min.z;return{box:e,top:e.min.y,longX:n>=s,cx:(e.min.x+e.max.x)/2,cz:(e.min.z+e.max.z)/2,L:Math.max(n,s),S:Math.min(n,s)}}function zf(i,t){const[e,n]=t,s=e*i.L,r=n*i.S;return i.longX?[i.cx+s,i.cz+r]:[i.cx+r,i.cz+s]}function yc(i,t,e,n=0){const s=ta(Bf(ta(i),n)),[r,o]=zf(t,e);return Jo(s,r,t.top,o)}function yb(i){let t=i*9301+49297;return()=>(t=(t*9301+49297)%233280)/233280}function Mb(i,{id:t,colors:e,n,seed:s=1,keep:r=[-.44,.44]}){const o=Nt.parts.get(t.toLowerCase());if(!o)return[];const a=yb(s),l=Math.max(o.max[0]-o.min[0],o.max[2]-o.min[2])+24,c=[],u=[];for(let h=0,d=0;h<n&&d<n*60;d++){const f=[r[0]+a()*(r[1]-r[0]),-.4+a()*.8],[g,v]=zf(i,f);u.some(([p,m])=>Math.hypot(p-g,m-v)<l)||(u.push([g,v]),c.push(...yc([{id:o.id,color:e[h%e.length],m:[0,0,0,1,0,0,0,1,0,0,0,1]}],i,f,Math.round(a()*3)*90)),h++)}return c}const gl=new Map;async function ld(i,t){return gl.has(i)||gl.set(i,fetch("templates/"+i).then(e=>e.text())),Dr(await gl.get(i),t?{main:t}:void 0)}function cd(i,t){return t?i.map(e=>{const n=Nt.parts.get(e.id.toLowerCase());return n&&t.cats.includes(n.cat)?{...e,color:t.to}:e}):i}const vl=new Map;async function sh(i){if(vl.has(i.id))return vl.get(i.id);let t=[],e=[];if(i.build)t=i.build();else if(i.compose){let s=null;for(const r of i.compose){if(r.scatter){s&&t.push(...Mb(s,r.scatter));continue}if(r.build){const c=r.build();t.push(...c),s||(s=xc(c));continue}if(r.place){s&&t.push(...yc([{id:r.place.id,color:r.place.color,m:[0,0,0,1,0,0,0,1,0,0,0,1]}],s,r.place.at,r.place.yaw));continue}const o=await ld(r.file,r.sub);e.push(...o.missing);let a=cd(r.normalize?ta(o.parts):o.parts,r.recolor),l=r.yaw||0;if(r.alongLong&&s){const c=Is(a);c.max.x-c.min.x>=c.max.z-c.min.z!==s.longX&&(l+=90)}r.at&&s?a=yc(a,s,r.at,l):l&&(a=Bf(a,l)),t.push(...a),s||(s=xc(a))}}else{const s=await ld(i.file,i.sub);t=cd(i.normalize||!i.field&&!i.keep?ta(s.parts):s.parts,i.recolor),e=s.missing}const n={parts:t,missing:[...new Set(e)]};return vl.set(i.id,n),n}let Qe=null;function si(){if(!Qe)return;const i=Qe;cancelAnimationFrame(i.raf),Qe=null,Tt("#animbar").hidden=!0,i.rig.onStop&&i.rig.onStop(),Yn()}function ua(i,t){si();const e=i.frame(0);i.keep||L.loadData(e.map(c=>({id:c.id,color:c.color,m:c.m}))),L.animFrame(e);const n=Tt("#animbar");n.hidden=!1,n.innerHTML=`<button class="ab-play" title="Play / pause (space)"></button><div class="ab-track"><input type="range" min="0" max="${i.duration}" step="0.01" value="0"/><div class="ab-chaps">${i.chapters.map(c=>`<i style="left:${100*c.t/i.duration}%" title="${c.label}"></i>`).join("")}</div></div><span class="ab-time">0.0 s</span><span class="ab-label"></span><select class="ab-speed" title="Speed"><option value="0.5">½×</option><option value="1" selected>1×</option><option value="2">2×</option></select><button class="ab-x" title="Close the animation">✕</button>`;const s=Qe={rig:i,t:0,playing:!0,speed:1,raf:0,last:performance.now(),name:t},r=n.querySelector("input"),o=n.querySelector(".ab-play"),a=()=>{L.animFrame(i.frame(s.t)),r.value=s.t,n.querySelector(".ab-time").textContent=s.t.toFixed(1)+" s / "+i.duration.toFixed(1)+" s",n.querySelector(".ab-label").textContent=i.labelAt(s.t),o.innerHTML=s.playing?"❚❚":"▶"},l=c=>{if(Qe!==s)return;const u=Math.min(.1,(c-s.last)/1e3);s.last=c,s.playing&&(s.t+=u*s.speed,s.t>=i.duration&&(s.t=i.duration,s.playing=!1),a()),s.raf=requestAnimationFrame(l)};o.onclick=()=>{s.t>=i.duration&&(s.t=0),s.playing=!s.playing,s.last=performance.now(),a()},r.oninput=()=>{s.t=+r.value,s.playing=!1,a()},n.querySelector(".ab-speed").onchange=c=>{s.speed=+c.target.value},n.querySelector(".ab-x").onclick=si,Yn(),a(),s.raf=requestAnimationFrame(l),Me(`${t}: ${i.chapters.length} steps, ${i.duration.toFixed(0)} s — press space to pause`)}async function Vf(i){if(da(i.name),j.wiring=new Map,j.program=null,i.anim){const n=await(await fetch("templates/"+i.file)).text(),s=Qc(n);if(s){j.rigText=n,ua(s,i.name),j.name=i.name,L.setView("iso"),On(!0);return}}si();const{parts:t,missing:e}=await sh(i);L.loadData(t),j.name=i.name,On(!0),Me(t.length?`${i.name}: ${t.length} parts${e.length?` (${e.length} unknown skipped)`:""}`:"Blank studio ready")}async function Gf(i){const t=L.toData();if(!t.length)return Vf(i);const{parts:e}=await sh(i);if(!e.length)return;const n=Is(t);let s;if(i.field){const o=xc(e)||{top:Is(e).min.y,cx:0,cz:0};s=Jo(e,(n.min.x+n.max.x)/2-o.cx,n.max.y-o.top,(n.min.z+n.max.z)/2-o.cz)}else{const o=Is(e);s=Jo(e,n.max.x+64-o.min.x,n.max.y-o.max.y,(n.min.z+n.max.z)/2-(o.min.z+o.max.z)/2)}L.pushUndo();const r=s.map(o=>L.addPart(o.id,o.color,ha(o.m),{silent:!0})).filter(Boolean);L.select(i.field?[]:r.map(o=>o.uid)),L.dirty=!0,L.emit("change"),i.field?L.setView("iso"):L.focus(),Me(i.field?`${i.name} placed under your model`:`Added ${i.name} (${r.length} parts) — drag it into place`)}async function bb(i,t){try{const{parts:e}=await sh(i);if(!e.length){t.innerHTML=Zt("plus");return}const n=e.slice(0,6e3).map(s=>({obj:Pr(s.id,s.color),mat:ha(s.m),id:s.id})).filter(s=>s.obj);t.style.backgroundImage=`url(${Pf(n)})`,t.textContent=""}catch(e){console.warn(e)}}let Co=null;async function Sb(){if(Co)return Co;const i=await(await fetch("logo.png")).blob();return Co=await new Promise(t=>{const e=new FileReader;e.onload=()=>t(e.result),e.readAsDataURL(i)}),Co}async function Hf(){if(!L.parts.length){Me("Build something first (or pick a template), then generate slides");return}L.cancelPlacing();const i=zs(`<header><img src="logo.png" alt=""/><h2>Generating slides…</h2><button class="x">✕</button></header><div class="body"><div class="genbar"><i></i></div><p class="lockp" id="genMsg">Planning build steps for ${L.parts.length} parts…</p></div>`),t=i.querySelector(".genbar i");await new Promise(g=>setTimeout(g,30));let e;const n=Sf(L.parts),s=(n.length?n:L.parts).map(g=>({id:g.id,color:g.color,m:kf(g.mat)})),r=j.team,o=[r.number&&"Team "+r.number,r.robot].filter(Boolean).join(" · ");try{e=await xM(s,j.name,{team:o,partThumb:Df,onProgress:g=>{t.style.width=Math.round(g*100)+"%"}})}catch(g){console.error(g),i.querySelector("#genMsg").textContent="Could not generate slides: "+g.message;return}if(Tt("#modal").hidden)return;const a=await Sb(),l=zs(`<header><img src="logo.png" alt=""/><h2>${j.name} — build slides</h2>
    <button class="tb" id="sPrint" title="Print or save as PDF">${Zt("print")}<span>Print / PDF</span></button>
    <button class="tb" id="sSave" title="Save a self-contained slideshow file">${Zt("save")}<span>Save slides</span></button><button class="x">✕</button></header>
    <div class="body viewer"><style>${Mf}</style><div id="sStage"></div>
    <div class="snav"><button class="btn" id="sPrev">${Zt("arrow-left")}</button><span id="sNum"></span><button class="btn" id="sNext">${Zt("arrow-right")}</button></div>
    <div class="strip" id="sStrip"></div></div>`);l.classList.add("wide");let c=0;const u=l.querySelector("#sStage"),h=l.querySelector("#sStrip");e.forEach((g,v)=>{const p=ft("button",{className:"sthumb",title:g.kind==="step"?"Step "+g.step:g.kind==="cover"?"Cover":"Parts list"});p.innerHTML=g.img?`<img src="${g.img}"/>`:"<span>Parts</span>",p.innerHTML+=`<em>${g.kind==="step"?g.step:g.kind==="cover"?"★":"≡"}</em>`,p.onclick=()=>d(v),h.append(p)});const d=g=>{c=Math.max(0,Math.min(e.length-1,g)),u.innerHTML=yf(e[c],a),l.querySelector("#sNum").textContent=`${c+1} / ${e.length}`,h.querySelectorAll(".sthumb").forEach((v,p)=>v.classList.toggle("on",p===c)),h.children[c].scrollIntoView({block:"nearest",inline:"center"})};l.querySelector("#sPrev").onclick=()=>d(c-1),l.querySelector("#sNext").onclick=()=>d(c+1),window.__slideNav=g=>{["ArrowRight","PageDown"," "].includes(g.key)&&(g.preventDefault(),d(c+1)),["ArrowLeft","PageUp"].includes(g.key)&&(g.preventDefault(),d(c-1))};const f=yM(e,j.name,a);l.querySelector("#sSave").onclick=async()=>{await Vs(j.name.replace(/[^\w\-]+/g,"_")+"-slides.html",f,"text/html"),Me("Slides saved — open the file in any browser")},l.querySelector("#sPrint").onclick=()=>{const g=ft("iframe",{style:"position:fixed;right:0;bottom:0;width:0;height:0;border:0"});document.body.append(g),g.srcdoc=f,g.onload=()=>{setTimeout(()=>{g.contentWindow.focus(),g.contentWindow.print(),setTimeout(()=>g.remove(),6e4)},300)}},d(0),Me(`${e.length-2} build steps ready`)}let hd;function ud(){clearTimeout(hd),hd=setTimeout(()=>{Tt("#comp").hidden?j.showBox&&(bf(j.game),mc(L,wf(L))):Mr()},250)}function Mr(){var f,g;bf(j.game);const i=Ds[j.game]||Ds.levelup,t=Tt("#comp"),e=wf(L),n=j.team,s=v=>String(v||"").replace(/[&<>"]/g,p=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[p]),r={pass:"✓",fail:"✕",warn:"!",info:"i"},o=e.checks.filter(v=>v.ok==="fail").length,a=e.checks.filter(v=>v.ok==="warn").length,l=e.robot.length?o?`<div class="verdict bad">✕ ${o} problem${o>1?"s":""} to fix before inspection</div>`:a?`<div class="verdict warn">! Legal so far — ${a} thing${a>1?"s":""} to check</div>`:'<div class="verdict good">✓ Ready for inspection</div>':'<div class="verdict">Build or load a robot to inspect it.</div>',c=(f=j.calc)[g=j.game]||(f[g]=i.score.map(()=>0)),u=i.score.reduce((v,[,p],m)=>v+p*c[m],0);t.innerHTML=`<div><div class="label">Game</div><select id="tGame" class="field gamesel">${Object.entries(Ds).map(([v,p])=>`<option value="${v}" ${v===j.game?"selected":""}>${p.name}${p.season?" ("+p.season+")":""}</option>`).join("")}</select>
    <div class="insp-sub" style="margin-top:6px">Start inside ${i.start.w}″ × ${i.start.l}″ × ${i.start.h}″. ${i.expand}${i.manual?` <a href="${i.manual}" target="_blank" rel="noopener">Game manual</a>`:""}</div></div>
    <div><div class="label">Team</div><div class="teamrow"><input class="field" id="tNum" maxlength="8" placeholder="Team # (e.g. 1234A)" value="${s(n.number)}"/><input class="field" id="tRobot" maxlength="24" placeholder="Robot name" value="${s(n.robot)}"/></div><div class="insp-sub" style="margin-top:6px">Shown on your build slides.</div></div>
    <div><div class="label">Robot inspection · VIQRC</div>${l}<div class="checks">${e.checks.map(v=>`<div class="chk ${v.ok}"><i>${r[v.ok]}</i><div><b>${v.title}</b><span>${v.detail}</span></div></div>`).join("")}</div>
    <label class="toggle"><input type="checkbox" id="tBox" ${j.showBox?"checked":""}/> Show the ${i.start.w}″ × ${i.start.l}″ × ${i.start.h}″ size box</label>
    <div class="insp-sub">Field tiles, walls and game pieces are left out. Rules change each season — check the current game manual.</div></div>
    ${i.score.length?`<div><div class="label">Score calculator · ${i.name}</div><div class="calc">${i.score.map(([v,p],m)=>`<div class="crow"><span>${v}<i>${p} pt${p>1?"s":""}</i></span><button data-i="${m}" data-d="-1">−</button><b>${c[m]}</b><button data-i="${m}" data-d="1">+</button></div>`).join("")}<div class="ctotal"><span>Total</span><b>${u}</b><button class="btn" id="cReset">Reset</button></div></div><div class="insp-sub">${i.note} Same scoring in Robot Skills.</div></div>`:""}
    <div><div class="label">Practice</div><div class="btnrow two"><button class="btn" id="tTimer">${Zt("play")} Match timer</button><button class="btn" id="tField">${Zt("template")} Put on ${i.name==="General rules"?"a field":i.name}</button></div>
    <div class="btnrow two" style="margin-top:6px"><button class="btn" id="tSlides">${Zt("slides")} Build slides</button><a class="btn" href="https://iqtournamentmanager.github.io" target="_blank" rel="noopener" style="text-decoration:none">${Zt("link")} Tournament</a></div></div>`;const h=()=>{j.team={number:Tt("#tNum").value.trim(),robot:Tt("#tRobot").value.trim()};try{localStorage.setItem("snapcadplus.team",JSON.stringify(j.team))}catch{}};Tt("#tGame").onchange=v=>{j.game=v.target.value,localStorage.setItem("snapcadplus.game",j.game),Mr()},t.querySelectorAll(".crow button").forEach(v=>v.onclick=()=>{const p=+v.dataset.i;c[p]=Math.max(0,c[p]+ +v.dataset.d),Mr()});const d=Tt("#cReset");d&&(d.onclick=()=>{c.fill(0),Mr()}),Tt("#tNum").oninput=h,Tt("#tRobot").oninput=h,Tt("#tBox").onchange=v=>{j.showBox=v.target.checked,mc(L,j.showBox?e:null)},Tt("#tTimer").onclick=()=>OM(Tt("#stage")),Tt("#tField").onclick=()=>{const v=jn.find(p=>p.id===i.field);if(L.parts.some(p=>/^228-2550-/i.test(p.id)))return Me("Your model already has a field");Gf(v)},Tt("#tSlides").onclick=Hf,mc(L,j.showBox?e:null)}function wb(){rn=new SM({getModel:()=>({ldr:uc(L.toData(),j.name),name:j.name}),setModel:(i,t,e)=>{const n=Dr(i);fl=!0;try{e?L.loadData(n.parts):L.applyRemote(n.parts),j.name=t||j.name}finally{fl=!1}rn.lastSent=uc(L.toData(),j.name),Qo(),eh(),ca(),On()},onPeers:()=>{Wf(),Mc(),!Tt("#modal").hidden&&Tt("#collabDlg")&&ea()},onSelection:()=>Mc(),onStatus:(i,t)=>{const e={hosting:"Session started — share the code!",guest:"Joined! You are building together.",joined:`${t} joined`,left:`${t||"Someone"} left`,"host-left":"The host ended the session. Your copy of the model is kept.",off:"You left the session"};e[i]&&Me(e[i]),Tt("#collabBtn").classList.toggle("on",rn.on)}}),L.on("change",()=>{fl||rn.pushModel()}),L.on("history",()=>{Qe&&L.undoStack.length&&si()}),L.on("selection",()=>{rn.on&&rn.pushSelection([...L.sel].map(i=>L.parts.findIndex(t=>t.uid===i)).filter(i=>i>=0))}),L.on("remote",()=>{Qo()})}function Mc(){rn&&L.setRemoteSel(Object.entries(rn.users).filter(([i])=>+i!==rn.id).map(([,i])=>({idx:i.sel||[],color:i.color})))}function Wf(){const i=Tt("#peers");if(i.innerHTML="",!!rn.on)for(const[t,e]of Object.entries(rn.users)){const n=ft("span",{className:"peer",title:e.name+(+t===rn.id?" (you)":"")+(+t==0?" · host":"")});n.style.background=e.color,n.textContent=(e.name||"?").trim().charAt(0).toUpperCase(),i.append(n)}}function ea(){const i=rn,t=d=>String(d).replace(/[&<>"]/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[f]);let e;i.on?e=`<div class="label">Room code</div><div class="codebig"><span>${i.code}</span><button class="btn" id="cCopy">${Zt("copy")} Copy</button></div>
    <p class="lockp">${i.host?"You are the host. Share this code — when you leave, the session ends.":"You joined this session. Your edits sync to everyone."}</p>
    <div class="label">In this session</div><div class="plist">${Object.entries(i.users).map(([d,f])=>`<div class="prow"><i style="background:${f.color}"></i>${t(f.name)}${+d===i.id?" <small>(you)</small>":""}${+d==0?" <small>· host</small>":""}</div>`).join("")}</div>
    <button class="big alt" id="cLeave">Leave session</button>`:e=`<p class="lockp" style="margin-top:0">Build the same model together in real time — on the web or the desktop app. Everyone sees each other's parts and selections as they work.</p>
    <div class="label">Your name</div><input id="cName" class="field" maxlength="20" value="${t(i.name)}"/>
    <div class="cgrid"><div class="cbox"><b>Start a session</b><small>Get a code to share with your team.</small><button class="big" id="cHost">${Zt("users")} Start session</button></div>
    <div class="cbox"><b>Join a session</b><small>Enter the 6-letter code you were given.</small><input id="cCode" class="field code" maxlength="6" placeholder="ABC123" autocomplete="off"/><button class="big alt" id="cJoin">${Zt("link")} Join</button></div></div>
    <p class="cerr" id="cErr"></p>`;const n=zs(`<header id="collabDlg"><img src="logo.png" alt=""/><h2>Collaborate</h2><button class="x">✕</button></header><div class="body">${e}</div>`,{narrow:!0}),s=d=>{const f=n.querySelector("#cErr");f&&(f.textContent=d)},r=n.querySelector("#cName");r&&(r.onchange=()=>i.setName(r.value));const o=(d,f)=>{d.disabled=f,d.style.opacity=f?.6:1},a=n.querySelector("#cHost");a&&(a.onclick=async()=>{i.setName(r.value),o(a,!0),s("Starting…");try{await i.hostSession(),ea()}catch(d){s(String(d)),o(a,!1)}});const l=n.querySelector("#cJoin"),c=n.querySelector("#cCode");c&&(c.oninput=()=>{c.value=c.value.toUpperCase().replace(/[^A-Z0-9]/g,"")},c.onkeydown=d=>{d.key==="Enter"&&l.click()}),l&&(l.onclick=async()=>{if(c.value.length<6)return s("Enter the 6-letter code.");i.setName(r.value),o(l,!0),s("Connecting…");try{await i.join(c.value),ea()}catch(d){s(String(d)),o(l,!1)}});const u=n.querySelector("#cCopy");u&&(u.onclick=()=>{var d;(d=navigator.clipboard)==null||d.writeText(i.code).then(()=>Me("Code copied"),()=>Me(i.code))});const h=n.querySelector("#cLeave");h&&(h.onclick=()=>{i.leave(),Wf(),Mc(),ii()})}function Xf(){const i=e=>`<span class="kbd">${e}</span>`,t=(e,n)=>`<div><span>${e}</span><span>${n}</span></div>`;zs(`<header><img src="logo.png" alt=""/><h2>Controls</h2><button class="x">✕</button></header><div class="body">
  <div class="sechead">Build</div><div class="keys">
  ${t("Place a part","pick it, then "+i("Click"))}${t("Stop placing",i("Esc")+" or right-click")}
  ${t("Turn",i("R")+" / "+i("Shift+R"))}${t("Tilt",i("X")+" "+i("Z"))}
  ${t("Move part",i("Drag"))}${t("Lift part",i("Shift")+"+drag")}
  ${t("Nudge",i("←")+i("↑")+i("→")+i("↓"))}${t("Up / down",i("PgUp")+" "+i("PgDn"))}
  ${t("Resize tool",i("T"))}${t("Smaller / bigger",i("[")+" "+i("]"))}
  ${t("Duplicate",i(tn+"+D"))}${t("Delete",i("Del"))}
  ${t("Select all",i(tn+"+A"))}${t("Add to selection",i("Shift")+"+click")}</div>
  <div class="sechead">Camera</div><div class="keys">
  ${t("Orbit","drag empty space")}${t("Pan","right-drag")}${t("Zoom","scroll")}${t("Zoom to fit / selection",i("F")+" or double-click")}
  ${t("Views",i("1")+" iso "+i("2")+" top "+i("3")+" front "+i("4")+" side")}${t("Tools",i("Q")+" select "+i("W")+" move "+i("E")+" rotate")}</div>
  <div class="sechead">File</div><div class="keys">
  ${t("Undo / redo",i(tn+"+Z")+" "+i(tn+"+Shift+Z"))}${t("Copy / paste",i(tn+"+C")+" "+i(tn+"+V"))}
  ${t("Save",i(tn+"+S"))}${t("Open",i(tn+"+O"))}</div>
  <p class="lockp" style="margin-top:16px">SnapCAD+ opens and saves standard <b>.ldr</b> and <b>.mpd</b> files, so models are compatible with the original SnapCAD. Parts library © VEX Robotics / LDraw community (CCAL).</p></div>`)}function Eb(){try{localStorage.removeItem("snapcadplus.usage")}catch{}}function Tb(){window.addEventListener("keydown",i=>{const t=(i.target.tagName||"").toLowerCase(),e=t==="input"||t==="textarea"||i.target.isContentEditable;{const o=Tt("#home");if(o&&!o.hidden){i.key==="Escape"&&j.pid&&(L.parts.length||j.everSaved)&&ws();return}}if(!Tt("#modal").hidden){i.key==="Escape"?ii():window.__slideNav&&window.__slideNav(i);return}if(i.key==="Escape"){if(!Tt("#modal").hidden)return ii();L.placing?L.cancelPlacing():L.select([]);return}if(e||t==="select")return;const n=i.metaKey||i.ctrlKey,s=i.key.toLowerCase();if(n){s==="z"?(i.preventDefault(),i.shiftKey?L.redo():L.undo()):s==="y"?(i.preventDefault(),L.redo()):s==="c"?(L.copy(),Me("Copied")):s==="x"?(L.copy(),L.deleteSel()):s==="v"?L.paste():s==="d"?(i.preventDefault(),L.duplicateSel()):s==="a"?(i.preventDefault(),L.selectAll()):s==="s"?(i.preventDefault(),Of()):s==="o"?(i.preventDefault(),nh()):s==="n"&&(i.preventDefault(),ih());return}const r=i.shiftKey?32:L.grid;switch(s){case"delete":case"backspace":i.preventDefault(),L.deleteSel();break;case"r":L.rotateSel("y",i.shiftKey?-L.rotSnap:L.rotSnap);break;case"x":L.rotateSel("x",i.shiftKey?-L.rotSnap:L.rotSnap);break;case"z":L.rotateSel("z",i.shiftKey?-L.rotSnap:L.rotSnap);break;case"q":L.setMode("select");break;case"w":L.setMode("move");break;case"e":L.setMode("rotate");break;case"t":L.setMode("resize");break;case"[":L.scaleSel(.8);break;case"]":L.scaleSel(1.25);break;case"f":L.focus();break;case"?":case"/":Xf();break;case"1":L.setView("iso");break;case"2":L.setView("top");break;case"3":L.setView("front");break;case"4":L.setView("right");break;case"pageup":i.preventDefault(),L.nudge(0,r,0);break;case"pagedown":i.preventDefault(),L.nudge(0,-r,0);break;case"arrowup":case"arrowdown":case"arrowleft":case"arrowright":{if(!L.sel.size)return;i.preventDefault();const o=Nf(),a=s==="arrowup"?1:s==="arrowdown"?-1:0,l=s==="arrowright"?1:s==="arrowleft"?-1:0;L.nudge((a*o.fx+l*-o.fz)*r,0,(a*o.fz+l*o.fx)*r);break}default:return}})}function da(i){j.pid=Kc(),j.created=Date.now(),j.rigText=null,j.everSaved=!1,Us="",j.thumbAt=0,i&&(j.name=i)}let Us="";function Ab(){try{L.draw();const i=L.dom,t=400,e=250,n=i.width,s=i.height,r=t/e;let o=n,a=n/r;a>s&&(a=s,o=s*r);const l=ft("canvas",{width:t,height:e});return l.getContext("2d").drawImage(i,(n-o)/2,(s-a)/2,o,a,0,0,t,e),l.toDataURL("image/jpeg",.82)}catch{return Us}}function br(i){const t=Tt("#usage");t&&(t.hidden=!i,t.className="saved "+i,t.textContent=i==="saving"?"Saving…":i==="saved"?"✓ Saved":"",t.title="Your work saves automatically — open Home to see all your robots")}async function $f(){if(Qe&&Qe.rig.codeRun)return;if(!j.pid){if(!L.parts.length){br("");return}da()}if(!L.parts.length&&!j.everSaved){br("");return}const i=Qe&&j.rigText?j.rigText:jf();(Date.now()-(j.thumbAt||0)>5e3||!Us)&&(L.parts.length&&(Us=Ab()),j.thumbAt=Date.now()),await Zo({id:j.pid,name:j.name,ldr:i,thumb:Us,parts:L.parts.length,created:j.created||Date.now(),updated:Date.now()}),j.everSaved=!0;try{localStorage.setItem("snapcadplus.lastProject",j.pid)}catch{}br("saved")}function On(i=!1){if(clearTimeout(Ko),Qe&&Qe.rig.codeRun)return;(L.parts.length||j.everSaved)&&br("saving");const t=()=>$f().catch(e=>{console.warn(e),br("")});i?t():Ko=setTimeout(t,900)}async function qf(i,{stayHome:t=!1}={}){const e=await zM(i);if(!e)return!1;si(),clearTimeout(Ko),j.pid=e.id,j.created=e.created,j.name=e.name,j.everSaved=!0,Us=e.thumb||"",j.thumbAt=Date.now();const n=Qc(e.ldr);if(n)j.rigText=e.ldr,ua(n,e.name),L.setView("iso");else{j.rigText=null;const s=Dr(e.ldr);L.loadData(s.parts),Yf(e.ldr),L.setView("iso")}try{localStorage.setItem("snapcadplus.lastProject",e.id)}catch{}return t||ws(),!0}function ws(){const i=Tt("#home");i&&(i.hidden=!0)}const In=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);async function Sr(){L.cancelPlacing(),ii(),j.pid&&(L.parts.length||j.everSaved)&&(clearTimeout(Ko),await $f().catch(()=>{}));let i=Tt("#home");i||(i=ft("div",{id:"home"}),document.body.append(i)),i.hidden=!1;const t=await Ef(),e=t.find(o=>o.id===j.pid);i.innerHTML=`<div class="hwrap">
    <header class="hhead"><img src="logo.png" alt=""/><div><h1>SnapCAD<b>+</b></h1><p class="slogan">${In(Rf)}</p></div><span class="grow"></span>${e?`<button class="big alt" id="hBack">${Zt("arrow-left")} Back to “${In(e.name)}”</button>`:""}</header>
    <div class="hactions">
      <button class="hact" id="hNew">${Zt("plus")}<b>New robot</b><span>An empty build plate</span></button>
      <button class="hact" id="hTpl">${Zt("template")}<b>Start from a template</b><span>${jn.length} robots, fields and mechanisms</span></button>
      <button class="hact" id="hOpen">${Zt("folder")}<b>Open a file</b><span>.ldr or .mpd from SnapCAD or SnapCAD+</span></button>
    </div>
    <div class="hbar"><h2>Your robots <span>${t.length}</span></h2><input id="hSearch" placeholder="Search your robots…" ${t.length?"":"hidden"}/></div>
    <div class="hgrid" id="hGrid"></div>
    <p class="hnote">${Zt("save")} Everything saves automatically as you build — ${wn?"on this computer":"in this browser"}. Use Download to back up a robot or share it.</p>
  </div>`;const n=i.querySelector("#hGrid"),s=(o="")=>{n.innerHTML="";const a=t.filter(l=>l.name.toLowerCase().includes(o.toLowerCase()));if(!t.length){n.innerHTML='<div class="hempty"><b>No saved robots yet</b><span>Start a new robot or pick a template — it will show up here and save itself as you build.</span></div>';return}if(!a.length){n.innerHTML=`<div class="hempty"><b>No robots match “${In(o)}”</b></div>`;return}for(const l of a){const c=ft("div",{className:"pcard"+(l.id===j.pid?" cur":"")});c.innerHTML=`<div class="pth" style="${l.thumb?`background-image:url(${l.thumb})`:""}">${l.thumb?"":Zt("template")}${l.id===j.pid?'<i class="pnow">Open now</i>':""}</div>
        <div class="pinfo"><b title="${In(l.name)}">${In(l.name)}</b><span>${l.parts} part${l.parts===1?"":"s"} · ${GM(l.updated)}</span></div>
        <div class="pact"><button title="Rename" data-a="ren">${Zt("edit")}</button><button title="Duplicate" data-a="dup">${Zt("copy")}</button><button title="Download .ldr" data-a="dl">${Zt("down")}</button><button title="Delete" data-a="del" class="danger">${Zt("trash")}</button></div>`,c.onclick=async u=>{var d;const h=(d=u.target.closest("button"))==null?void 0:d.dataset.a;if(!h){await qf(l.id);return}if(u.stopPropagation(),h==="ren"){const f=prompt("Rename robot",l.name);f&&f.trim()&&(l.name=f.trim(),await Zo(l),l.id===j.pid&&(j.name=l.name),Sr())}if(h==="dup"&&(await Zo({...l,id:Kc(),name:l.name+" copy",created:Date.now(),updated:Date.now()}),Sr()),h==="dl"&&await Vs(l.name.replace(/[^\w\-]+/g,"_")+(/^0 FILE/m.test(l.ldr)?".mpd":".ldr"),l.ldr,"text/plain"),h==="del"){if(!confirm(`Delete “${l.name}”? This can't be undone.`))return;await VM(l.id),l.id===j.pid&&(j.pid=null,j.everSaved=!1,si(),L.loadData([],{fit:!1}),j.wiring=new Map,j.program=null),Sr()}},n.append(c)}};s(),i.querySelector("#hSearch").oninput=o=>s(o.target.value),i.querySelector("#hNew").onclick=()=>{ih(),ws()},i.querySelector("#hTpl").onclick=()=>{ws(),Ff()},i.querySelector("#hOpen").onclick=()=>{ws(),nh()};const r=i.querySelector("#hBack");r&&(r.onclick=ws)}function jf(){const i=uc(L.toData(),j.name),t=[],e=lb(L.parts,j.wiring);if(Object.keys(e).length&&t.push("0 !SNAPCAD_WIRES "+JSON.stringify(e)),j.program){const r=j.program,o=r.json?{...r.json}:null;o&&(delete o.textContent,delete o.workspace),t.push("0 !SNAPCAD_CODE "+JSON.stringify({name:r.name,lang:r.lang,code:r.code,devices:r.devices,json:o,front:j.front}))}if(!t.length)return i;const n=i.split(`
`),s=n.findIndex(r=>r.startsWith("0 Author:"));return n.splice(s+1,0,...t),n.join(`
`)}function Yf(i){j.wiring=new Map,j.program=null,j.front=1;const t=i.match(/^0 !SNAPCAD_WIRES (.+)$/m),e=i.match(/^0 !SNAPCAD_CODE (.+)$/m);try{t&&(j.wiring=cb(L.parts,JSON.parse(t[1])))}catch{}try{if(e){const n=JSON.parse(e[1]);n.json&&(n.lang==="blocks"?n.json.workspace=n.code:n.json.textContent=n.code),j.program=n,j.front=n.front||1}}catch{}fa(!0)}let je=null,dd=null,zo=null;function fa(i=!1){clearTimeout(dd);const t=()=>{if(je||(je=new Nn,je.matrixAutoUpdate=!1,L.scene.add(je)),j.autoWire){const e=Cf(L.parts,j.wiring);j.wiring=e.wiring}else{const e=new Set(L.parts.map(n=>n.uid));for(const n of[...j.wiring.keys()])e.has(n)||j.wiring.delete(n)}Yn(),Vo(),ca()};i?t():dd=setTimeout(t,160)}function Yn(){if(!je)return;je.matrix.identity(),je.visible=j.showWires&&!(Qe&&!Qe.rig.codeRun);const i=ab(je,L.parts,j.wiring,{highlight:zo});je.traverse(t=>{t.raycast=()=>{}}),j.wireProblems=i.problems,L.dirty=!0}function Vo(){const i=Tt("#wires");if(!i||i.hidden)return;i.innerHTML="";const{brain:t,devices:e}=th(L.parts);if(i.append(ft("div",{},ft("div",{className:"insp-title",textContent:"Wiring"}),ft("div",{className:"insp-sub",textContent:t?"Smart Cables from the Brain to every motor and sensor.":"Connect motors and sensors to a Robot Brain."}))),!t){i.append(ft("div",{className:"tipbox",innerHTML:e.length?`<b>${e.length} motor${e.length>1?"s/sensors":"/sensor"} found.</b><br>Add a Robot Brain and they'll be wired up automatically.`:"Add a <b>Robot Brain</b>, then motors and sensors from <b>Electronics</b> — each one gets a port and a cable automatically."}));const h=ft("button",{className:"btn wide",innerHTML:Zt("plus")+" Add a Robot Brain"});h.onclick=()=>{L.setMode("select"),L.startPlacing("228-2540c02",7),Me("Click to place the Brain · Esc to stop")},i.append(h);return}const n=ft("div",{className:"btnrow two"}),s=ft("button",{className:"btn",innerHTML:Zt("plug")+" Auto-wire all",title:"Give every device a port again: drive motors on 1 and 6, like VEXcode"});s.onclick=()=>{j.wiring=Cf(L.parts,j.wiring,{reset:!0}).wiring,j.autoWire=!0,Yn(),Vo(),On(),Me("Wired "+j.wiring.size+" devices")};const r=ft("button",{className:"btn"+(j.showWires?" on":""),innerHTML:Zt("eye")+(j.showWires?" Cables shown":" Cables hidden")});r.onclick=()=>{j.showWires=!j.showWires,Yn(),Vo()},n.append(s,r),i.append(n);const o=j.wireProblems||[];o.length&&i.append(ft("div",{className:"warnbox",textContent:`Port ${o.join(", ")} has two devices plugged in — pick a different port for one of them.`}));const a=new Set([...j.wiring.values()].map(h=>h.port)),l=ft("div",{className:"wirelist"}),c=[...e].sort((h,d)=>{var f,g;return(((f=j.wiring.get(h.p.uid))==null?void 0:f.port)||99)-(((g=j.wiring.get(d.p.uid))==null?void 0:g.port)||99)});for(const h of c){const d=j.wiring.get(h.p.uid),f=ft("div",{className:"wirerow"+(zo===h.p.uid?" on":"")+(d&&o.includes(d.port)?" bad":"")}),g=ft("i",{className:"wk "+(h.kind==="motor"?"m":"s"),title:lr[h.kind]}),v=ft("input",{value:d?d.name:"",placeholder:lr[h.kind],title:"Name used in your program"});v.onchange=()=>{const y=v.value.replace(/[^\w]/g,"")||lr[h.kind].replace(/\s/g,"");v.value=y,d&&(d.name=y,On())};const p=ft("select",{title:"Brain port"});p.innerHTML='<option value="">—</option>'+[...Array(12)].map((y,x)=>`<option value="${x+1}" ${d&&d.port===x+1?"selected":""}>Port ${x+1}${a.has(x+1)&&!(d&&d.port===x+1)?" ·":""}</option>`).join(""),p.onchange=()=>{j.autoWire=!1,p.value?j.wiring.set(h.p.uid,{port:+p.value,name:v.value||(h.kind==="motor"?"Motor":lr[h.kind].split(" ")[0])+p.value}):j.wiring.delete(h.p.uid),Yn(),Vo(),On()};const m=ft("span",{className:"wl",textContent:lr[h.kind]});f.append(g,ft("div",{className:"wn"},v,m),p),f.onmouseenter=()=>{zo=h.p.uid,Yn()},f.onmouseleave=()=>{zo=null,Yn()},f.onclick=y=>{y.target.tagName==="INPUT"||y.target.tagName==="SELECT"||L.select([h.p.uid])},l.append(f)}i.append(l),i.append(ft("div",{className:"insp-sub",textContent:`${a.size} of 12 ports used · new motors and sensors get a free port automatically. Hover a row to find its cable.`}));const u=ft("button",{className:"btn wide",innerHTML:Zt("code")+" Load a program for this robot…"});u.onclick=Qf,i.append(u)}const Cb=".iqpython,.iqcpp,.iqblocks,.v5python,.v5cpp,.v5blocks,.py,.cpp,.cc,.c,.h,.hpp,.txt,.xml,.json,.ino";function Go(){const{devices:i}=th(L.parts);return i.map(t=>({...j.wiring.get(t.p.uid),kind:t.kind,uid:t.p.uid})).filter(t=>t.port)}function Zf(i,t){const e=i.replace(/_/g,"").toLowerCase();let n=null;const s=(t.devices||[]).find(c=>c.name&&c.name.replace(/_/g,"").toLowerCase()===e);if(s&&(n=s.port),!n){const c=new RegExp("\\b"+i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s*=\\s*(?:Motor|motor)\\s*\\(\\s*(?:Ports\\.)?PORT(\\d+)","i"),u=(t.code||"").match(c)||(t.code||"").match(new RegExp("motor\\s+"+i+"\\s*=\\s*motor\\s*\\(\\s*PORT(\\d+)","i"));u&&(n=+u[1])}if(!n){const c=e.match(/(\d+)$/);c&&(n=+c[1])}const r=Go(),o=n?r.filter(c=>c.port===n):[],a=r.filter(c=>c.name.replace(/_/g,"").toLowerCase()===e||e.length>3&&c.name.toLowerCase().includes(e.replace(/motor$/,""))&&e.replace(/motor$/,"").length>2);return(o.length?o:a).map(c=>L.parts.findIndex(u=>u.uid===c.uid)).filter(c=>c>=0)}function Qf(){const i=j.program||{name:"",lang:"python",code:"",devices:[],json:null},t=zs(`<header><img src="logo.png" alt=""/><h2>Code — load a program into the robot</h2><button class="x">✕</button></header>
  <div class="body codebody">
    <div class="codeL">
      <div class="codebar"><button class="btn" id="cLoad">${Zt("upload")} Load program file…</button><button class="btn" id="cExPy">Example · Python</button><button class="btn" id="cExCpp">Example · C++</button>
        <label class="sel"><select id="cLang"><option value="python">Python</option><option value="cpp">C++</option><option value="blocks">Blocks (XML)</option></select></label></div>
      <div class="codewrap" id="cWrap"><pre class="gutter" id="cGut"></pre><textarea id="cText" spellcheck="false" placeholder="Drop a program file here, load one, or paste code…"></textarea><div class="dropmsg">Drop to load</div></div>
      <p class="lockp small">Opens VEXcode IQ &amp; V5 projects (.iqpython .iqcpp .iqblocks .v5python .v5cpp .v5blocks) and plain .py .cpp .c .h .txt .xml files.</p>
    </div>
    <div class="codeR"><div id="cInfo"></div>
      <label class="lbl">Robot's front<select id="cFront"><option value="1">Faces −Z (away from the grid's start)</option><option value="-1">Faces +Z</option></select></label>
      <button class="big" id="cRun">${Zt("play")} Run it on the robot</button>
      <button class="btn wide" id="cVex">${Zt("down")} Save for VEXcode IQ</button>
      <button class="btn wide" id="cPlain">${Zt("save")} Save as plain file</button>
      <div class="tipbox small"><b>On the real robot:</b> open the saved file in VEXcode IQ (app or codeiq.vex.com), plug in the Brain and press <b>Download</b>. Browsers can't send programs straight to a Brain — VEXcode has to build them first.</div>
    </div></div>`),e=t.querySelector("#cText"),n=t.querySelector("#cGut"),s=t.querySelector("#cLang"),r=t.querySelector("#cInfo");e.value=i.code,s.value=i.lang,t.querySelector("#cFront").value=String(j.front||1);let o={...i};const a=()=>{const h=e.value.split(`
`).length;n.textContent=Array.from({length:Math.max(h,1)},(d,f)=>f+1).join(`
`),n.scrollTop=e.scrollTop},l=()=>{var g;if(o={...o,code:e.value,lang:s.value},j.program=e.value.trim()?o:null,On(),!e.value.trim())return r.innerHTML='<div class="insp-title">No program loaded</div><div class="insp-sub">Load a file or try an example.</div>',null;let h;try{h=YM(o)}catch(v){return r.innerHTML=`<div class="warnbox">Couldn't read this program: ${In(v.message)}</div>`,null}const d=Go(),f=h.motors.map(v=>{const p=Zf(v,o);return`<li><code>${In(v)}</code> → ${p.length?"found on the robot":"<em>no matching motor (check Wiring names/ports)</em>"}</li>`}).join("");return r.innerHTML=`<div class="insp-title">${In(o.name||"Untitled program")}</div><div class="insp-sub">${{python:"Python",cpp:"C++",blocks:"Blocks"}[o.lang]} · ${e.value.split(`
`).length} lines · runs about ${h.duration.toFixed(1)} s</div>
      <ul class="clist"><li>${h.steps} moves simulated</li>${h.end?`<li>Ends ${Math.round(Math.hypot(h.end.x,h.end.z))} mm from the start, facing ${Math.round((-h.end.h%360+360)%360)}°</li>`:""}${f}</ul>
      ${(g=o.devices)!=null&&g.length?`<div class="insp-sub">Devices in the file: ${o.devices.map(v=>`${In(v.name)}${v.port?" (port "+v.port+")":""}`).join(", ")}</div>`:""}
      ${d.length?"":'<div class="insp-sub">Tip: add a Brain and use the Wires tab so arm/claw motors light up while the program runs.</div>'}
      ${h.warnings.map(v=>`<div class="warnbox">${In(v)}</div>`).join("")}`,h},c=async h=>{const d=await h.text(),f=WM(h.name,d);o={name:h.name,...f},e.value=f.code,s.value=f.lang,a(),l(),Me(`Loaded ${h.name}`)};e.oninput=()=>{a(),clearTimeout(e._t),e._t=setTimeout(l,350)},e.onscroll=()=>{n.scrollTop=e.scrollTop},e.onkeydown=h=>{if(h.key==="Tab"){h.preventDefault();const d=e.selectionStart;e.setRangeText("    ",d,e.selectionEnd,"end"),e.oninput()}},s.onchange=l,t.querySelector("#cFront").onchange=h=>{j.front=+h.target.value,On()},t.querySelector("#cLoad").onclick=()=>{const h=ft("input",{type:"file",accept:Cb});h.onchange=()=>h.files[0]&&c(h.files[0]),h.click()},t.querySelector("#cExPy").onclick=()=>{o={name:"example.py",lang:"python",devices:[],json:null},e.value=id("python",Go()),s.value="python",a(),l()},t.querySelector("#cExCpp").onclick=()=>{o={name:"example.cpp",lang:"cpp",devices:[],json:null},e.value=id("cpp",Go()),s.value="cpp",a(),l()};const u=t.querySelector("#cWrap");u.ondragover=h=>{h.preventDefault(),u.classList.add("drag")},u.ondragleave=()=>u.classList.remove("drag"),u.ondrop=h=>{h.preventDefault(),u.classList.remove("drag");const d=h.dataTransfer.files[0];d&&c(d)},t.querySelector("#cRun").onclick=()=>{const h=l();h&&(ii(),Rb(h,o))},t.querySelector("#cVex").onclick=()=>{if(!e.value.trim())return;const h=ZM(o,e.value);Vs((o.name||j.name).replace(/\.[^.]+$/,"").replace(/[^\w\-]+/g,"_")+"."+h.ext,h.text,"application/json")},t.querySelector("#cPlain").onclick=()=>{if(!e.value.trim())return;const h=o.lang==="cpp"?"cpp":o.lang==="blocks"?"xml":"py";Vs((o.name||j.name).replace(/\.[^.]+$/,"").replace(/[^\w\-]+/g,"_")+"."+h,e.value,"text/plain")},a(),l(),setTimeout(()=>e.focus(),50)}function Rb(i,t){if(!L.parts.length){Me("Build or open a robot first");return}si();const e=L.toData(),n=L.bounds(),s=n?n.getCenter(new E):new E,r=[s.x,0,-s.z],o=j.front||1,a={};for(const g of i.motors)a[g]=Zf(g,t);const l=new At().makeRotationX(Math.PI);let c=new Set;const u={codeRun:!0,keep:!0,duration:i.duration,chapters:i.chapters,labelAt:g=>i.labelAt(g),frame:g=>{const v=i.poseAt(g),p=nd([0,0,0,1,0,0,0,1,0,0,0,1],v,r,o);if(je){const y=new At().set(p[3],p[4],p[5],p[0],p[6],p[7],p[8],p[1],p[9],p[10],p[11],p[2],0,0,0,1);je.matrix.copy(l).multiply(y).multiply(l),je.matrixWorldNeedsUpdate=!0}const m=new Set;for(const y of i.motorsAt(g))for(const x of a[y]||[])m.add(x);for(const y of c)!m.has(y)&&L.parts[y]&&(L.parts[y].obj.userData.sel.visible=!1);for(const y of m)L.parts[y]&&(L.parts[y].obj.userData.sel.visible=!0);return c=m,e.map(y=>({id:y.id,color:y.color,m:nd(y.m,v,r,o),visible:!0}))},onStop:()=>{for(const g of c)L.parts[g]&&(L.parts[g].obj.userData.sel.visible=!1);L.animFrame(e.map(g=>({m:g.m,visible:!0}))),je&&(je.matrix.identity(),je.matrixWorldNeedsUpdate=!0),L.select([]),Yn()}};ua(u,"Program: "+(t.name||"untitled"));const h=Math.max(400,Math.hypot(i.end.x,i.end.z)*2.52*1.4),d=new E(s.x+i.end.x*2.52*o/2,s.y,s.z-i.end.z*2.52*o/2),f=L.camera.position.clone().sub(L.orbit.target).normalize();L.orbit.target.copy(d),L.camera.position.copy(d).add(f.multiplyScalar(Math.max(h,n?n.getSize(new E).length()*1.6:600))),L.dirty=!0}function Kf(i){document.querySelectorAll(".tabs button").forEach(t=>t.classList.toggle("on",t.dataset.tab===i));for(const t of["inspect","bom","comp","wires"])Tt("#"+t).hidden=t!==i;i==="comp"&&Mr(),i==="wires"&&fa(!0)}async function Pb(){L=new Vy(Tt("#viewport")),window.__ed=L;const i=Tt("#loading .bar i");try{await Ny(s=>i.style.width=Math.round(s*100)+"%")}catch(s){Tt("#loading p").textContent="Could not load the parts library: "+s.message;return}await lM(),fb(),mb(),Uf(),Bo(),Tb();const t=()=>{eh(),ca()};L.on("selection",t),L.on("placing",()=>{t(),Bo()}),L.on("change",()=>{Qo(),t(),On(),ud(),fa()}),window.addEventListener("keydown",s=>{Qe&&s.code==="Space"&&!/input|textarea|select/i.test(s.target.tagName)&&(s.preventDefault(),Tt("#animbar .ab-play").click())}),L.on("remote",ud),L.on("settings",()=>{Tt("#gridSel").value=String(L.grid),Tt("#rotSel").value=String(L.rotSnap)}),Tt("#search").oninput=s=>{j.q=s.target.value,Bo()},document.querySelectorAll(".tabs button").forEach(s=>s.onclick=()=>Kf(s.dataset.tab)),wn&&wn.onOpenFile&&wn.onOpenFile(s=>_c(s.text,s.name)),wb(),Eb();let e=[];try{e=await Ef()}catch(s){console.warn("projects unavailable",s)}if(!e.length)try{const s=JSON.parse(localStorage.getItem("snapcadplus.autosave")||"null");if(s&&s.ldr){const r=Dr(s.ldr);if(r.parts.length){const o=Kc();await Zo({id:o,name:s.name||"My robot",ldr:s.ldr,thumb:"",parts:r.parts.length,created:Date.now(),updated:Date.now()}),localStorage.setItem("snapcadplus.lastProject",o)}}}catch{}const n=localStorage.getItem("snapcadplus.lastProject");if(n)try{await qf(n,{stayHome:!0})}catch(s){console.warn(s)}t(),Qo(),n||L.setView("iso"),Tt("#loading").classList.add("done"),setTimeout(()=>Tt("#loading").remove(),600),await Sr()}Pb();
