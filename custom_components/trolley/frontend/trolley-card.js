var mi=Object.create;var bn=Object.defineProperty;var vi=Object.getOwnPropertyDescriptor;var yi=Object.getOwnPropertyNames;var bi=Object.getPrototypeOf,xi=Object.prototype.hasOwnProperty;var A=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var wi=(r,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of yi(t))!xi.call(r,i)&&i!==e&&bn(r,i,{get:()=>t[i],enumerable:!(n=vi(t,i))||n.enumerable});return r};var Ei=(r,t,e)=>(e=r!=null?mi(bi(r)):{},wi(t||!r||!r.__esModule?bn(e,"default",{value:r,enumerable:!0}):e,r));var Q=A(ye=>{"use strict";Object.defineProperty(ye,"__esModule",{value:!0});function Hi(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}var qi=function r(t,e){Hi(this,r),this.data=t,this.text=e.text||t,this.options=e};ye.default=qi});var ir=A(Zt=>{"use strict";Object.defineProperty(Zt,"__esModule",{value:!0});Zt.CODE39=void 0;var Ui=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),ji=Q(),zi=Gi(ji);function Gi(r){return r&&r.__esModule?r:{default:r}}function Fi(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function Vi(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function Xi(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var Ki=(function(r){Xi(t,r);function t(e,n){return Fi(this,t),e=e.toUpperCase(),n.mod43&&(e+=Yi(Ji(e))),Vi(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n))}return Ui(t,[{key:"encode",value:function(){for(var n=be("*"),i=0;i<this.data.length;i++)n+=be(this.data[i])+"0";return n+=be("*"),{data:n,text:this.text}}},{key:"valid",value:function(){return this.data.search(/^[0-9A-Z\-\.\ \$\/\+\%]+$/)!==-1}}]),t})(zi.default),nr=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","-","."," ","$","/","+","%","*"],Wi=[20957,29783,23639,30485,20951,29813,23669,20855,29789,23645,29975,23831,30533,22295,30149,24005,21623,29981,23837,22301,30023,23879,30545,22343,30161,24017,21959,30065,23921,22385,29015,18263,29141,17879,29045,18293,17783,29021,18269,17477,17489,17681,20753,35770];function be(r){return Qi(rr(r))}function Qi(r){return Wi[r].toString(2)}function Yi(r){return nr[r]}function rr(r){return nr.indexOf(r)}function Ji(r){for(var t=0,e=0;e<r.length;e++)t+=rr(r[e]);return t=t%43,t}Zt.CODE39=Ki});var pt=A(P=>{"use strict";Object.defineProperty(P,"__esModule",{value:!0});var Ot;function xe(r,t,e){return t in r?Object.defineProperty(r,t,{value:e,enumerable:!0,configurable:!0,writable:!0}):r[t]=e,r}var or=P.SET_A=0,ar=P.SET_B=1,sr=P.SET_C=2,Dl=P.SHIFT=98,Zi=P.START_A=103,to=P.START_B=104,eo=P.START_C=105,Bl=P.MODULO=103,Il=P.STOP=106,Nl=P.FNC1=207,Hl=P.SET_BY_CODE=(Ot={},xe(Ot,Zi,or),xe(Ot,to,ar),xe(Ot,eo,sr),Ot),ql=P.SWAP={101:or,100:ar,99:sr},Ul=P.A_START_CHAR="\xD0",jl=P.B_START_CHAR="\xD1",zl=P.C_START_CHAR="\xD2",Gl=P.A_CHARS="[\0-_\xC8-\xCF]",Fl=P.B_CHARS="[ -\x7F\xC8-\xCF]",Vl=P.C_CHARS="(\xCF*[0-9]{2}\xCF*)",Xl=P.BARS=[11011001100,11001101100,11001100110,10010011e3,10010001100,10001001100,10011001e3,10011000100,10001100100,11001001e3,11001000100,11000100100,10110011100,10011011100,10011001110,10111001100,10011101100,10011100110,11001110010,11001011100,11001001110,11011100100,11001110100,11101101110,11101001100,11100101100,11100100110,11101100100,11100110100,11100110010,11011011e3,11011000110,11000110110,10100011e3,10001011e3,10001000110,10110001e3,10001101e3,10001100010,11010001e3,11000101e3,11000100010,10110111e3,10110001110,10001101110,10111011e3,10111000110,10001110110,11101110110,11010001110,11000101110,11011101e3,11011100010,11011101110,11101011e3,11101000110,11100010110,11101101e3,11101100010,11100011010,11101111010,11001000010,11110001010,1010011e4,10100001100,1001011e4,10010000110,10000101100,10000100110,1011001e4,10110000100,1001101e4,10011000010,10000110100,10000110010,11000010010,1100101e4,11110111010,11000010100,10001111010,10100111100,10010111100,10010011110,10111100100,10011110100,10011110010,11110100100,11110010100,11110010010,11011011110,11011110110,11110110110,10101111e3,10100011110,10001011110,10111101e3,10111100010,11110101e3,11110100010,10111011110,10111101110,11101011110,11110101110,11010000100,1101001e4,11010011100,1100011101011]});var Ct=A(we=>{"use strict";Object.defineProperty(we,"__esModule",{value:!0});var no=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),ro=Q(),io=oo(ro),I=pt();function oo(r){return r&&r.__esModule?r:{default:r}}function ao(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function so(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function co(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var lo=(function(r){co(t,r);function t(e,n){ao(this,t);var i=so(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e.substring(1),n));return i.bytes=e.split("").map(function(o){return o.charCodeAt(0)}),i}return no(t,[{key:"valid",value:function(){return/^[\x00-\x7F\xC8-\xD3]+$/.test(this.data)}},{key:"encode",value:function(){var n=this.bytes,i=n.shift()-105,o=I.SET_BY_CODE[i];if(o===void 0)throw new RangeError("The encoding does not start with a start character.");this.shouldEncodeAsEan128()===!0&&n.unshift(I.FNC1);var a=t.next(n,1,o);return{text:this.text===this.data?this.text.replace(/[^\x20-\x7E]/g,""):this.text,data:t.getBar(i)+a.result+t.getBar((a.checksum+i)%I.MODULO)+t.getBar(I.STOP)}}},{key:"shouldEncodeAsEan128",value:function(){var n=this.options.ean128||!1;return typeof n=="string"&&(n=n.toLowerCase()==="true"),n}}],[{key:"getBar",value:function(n){return I.BARS[n]?I.BARS[n].toString():""}},{key:"correctIndex",value:function(n,i){if(i===I.SET_A){var o=n.shift();return o<32?o+64:o-32}else return i===I.SET_B?n.shift()-32:(n.shift()-48)*10+n.shift()-48}},{key:"next",value:function(n,i,o){if(!n.length)return{result:"",checksum:0};var a=void 0,s=void 0;if(n[0]>=200){s=n.shift()-105;var c=I.SWAP[s];c!==void 0?a=t.next(n,i+1,c):((o===I.SET_A||o===I.SET_B)&&s===I.SHIFT&&(n[0]=o===I.SET_A?n[0]>95?n[0]-96:n[0]:n[0]<32?n[0]+96:n[0]),a=t.next(n,i+1,o))}else s=t.correctIndex(n,o),a=t.next(n,i+1,o);var l=t.getBar(s),g=s*i;return{result:l+a.result,checksum:g+a.checksum}}}]),t})(io.default);we.default=lo});var fr=A($e=>{"use strict";Object.defineProperty($e,"__esModule",{value:!0});var Y=pt(),cr=function(t){return t.match(new RegExp("^"+Y.A_CHARS+"*"))[0].length},lr=function(t){return t.match(new RegExp("^"+Y.B_CHARS+"*"))[0].length},ur=function(t){return t.match(new RegExp("^"+Y.C_CHARS+"*"))[0]};function Ee(r,t){var e=t?Y.A_CHARS:Y.B_CHARS,n=r.match(new RegExp("^("+e+"+?)(([0-9]{2}){2,})([^0-9]|$)"));if(n)return n[1]+"\xCC"+dr(r.substring(n[1].length));var i=r.match(new RegExp("^"+e+"+"))[0];return i.length===r.length?r:i+String.fromCharCode(t?205:206)+Ee(r.substring(i.length),!t)}function dr(r){var t=ur(r),e=t.length;if(e===r.length)return r;r=r.substring(e);var n=cr(r)>=lr(r);return t+String.fromCharCode(n?206:205)+Ee(r,n)}$e.default=function(r){var t=void 0,e=ur(r).length;if(e>=2)t=Y.C_START_CHAR+dr(r);else{var n=cr(r)>lr(r);t=(n?Y.A_START_CHAR:Y.B_START_CHAR)+Ee(r,n)}return t.replace(/[\xCD\xCE]([^])[\xCD\xCE]/,function(i,o){return"\xCB"+o})}});var pr=A(Ae=>{"use strict";Object.defineProperty(Ae,"__esModule",{value:!0});var uo=Ct(),fo=hr(uo),ho=fr(),po=hr(ho);function hr(r){return r&&r.__esModule?r:{default:r}}function go(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function Se(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function _o(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var mo=(function(r){_o(t,r);function t(e,n){if(go(this,t),/^[\x00-\x7F\xC8-\xD3]+$/.test(e))var i=Se(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,(0,po.default)(e),n));else var i=Se(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n));return Se(i)}return t})(fo.default);Ae.default=mo});var _r=A(Oe=>{"use strict";Object.defineProperty(Oe,"__esModule",{value:!0});var vo=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),yo=Ct(),bo=xo(yo),gr=pt();function xo(r){return r&&r.__esModule?r:{default:r}}function wo(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function Eo(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function $o(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var So=(function(r){$o(t,r);function t(e,n){return wo(this,t),Eo(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,gr.A_START_CHAR+e,n))}return vo(t,[{key:"valid",value:function(){return new RegExp("^"+gr.A_CHARS+"+$").test(this.data)}}]),t})(bo.default);Oe.default=So});var vr=A(Ce=>{"use strict";Object.defineProperty(Ce,"__esModule",{value:!0});var Ao=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),Oo=Ct(),Co=To(Oo),mr=pt();function To(r){return r&&r.__esModule?r:{default:r}}function ko(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function Ro(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function Po(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var Mo=(function(r){Po(t,r);function t(e,n){return ko(this,t),Ro(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,mr.B_START_CHAR+e,n))}return Ao(t,[{key:"valid",value:function(){return new RegExp("^"+mr.B_CHARS+"+$").test(this.data)}}]),t})(Co.default);Ce.default=Mo});var br=A(Te=>{"use strict";Object.defineProperty(Te,"__esModule",{value:!0});var Lo=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),Do=Ct(),Bo=Io(Do),yr=pt();function Io(r){return r&&r.__esModule?r:{default:r}}function No(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function Ho(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function qo(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var Uo=(function(r){qo(t,r);function t(e,n){return No(this,t),Ho(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,yr.C_START_CHAR+e,n))}return Lo(t,[{key:"valid",value:function(){return new RegExp("^"+yr.C_CHARS+"+$").test(this.data)}}]),t})(Bo.default);Te.default=Uo});var xr=A(j=>{"use strict";Object.defineProperty(j,"__esModule",{value:!0});j.CODE128C=j.CODE128B=j.CODE128A=j.CODE128=void 0;var jo=pr(),zo=te(jo),Go=_r(),Fo=te(Go),Vo=vr(),Xo=te(Vo),Ko=br(),Wo=te(Ko);function te(r){return r&&r.__esModule?r:{default:r}}j.CODE128=zo.default;j.CODE128A=Fo.default;j.CODE128B=Xo.default;j.CODE128C=Wo.default});var gt=A(J=>{"use strict";Object.defineProperty(J,"__esModule",{value:!0});var nu=J.SIDE_BIN="101",ru=J.MIDDLE_BIN="01010",iu=J.BINARIES={L:["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],G:["0100111","0110011","0011011","0100001","0011101","0111001","0000101","0010001","0001001","0010111"],R:["1110010","1100110","1101100","1000010","1011100","1001110","1010000","1000100","1001000","1110100"],O:["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],E:["0100111","0110011","0011011","0100001","0011101","0111001","0000101","0010001","0001001","0010111"]},ou=J.EAN2_STRUCTURE=["LL","LG","GL","GG"],au=J.EAN5_STRUCTURE=["GGLLL","GLGLL","GLLGL","GLLLG","LGGLL","LLGGL","LLLGG","LGLGL","LGLLG","LLGLG"],su=J.EAN13_STRUCTURE=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"]});var _t=A(ke=>{"use strict";Object.defineProperty(ke,"__esModule",{value:!0});var Qo=gt(),Yo=function(t,e,n){var i=t.split("").map(function(a,s){return Qo.BINARIES[e[s]]}).map(function(a,s){return a?a[t[s]]:""});if(n){var o=t.length-1;i=i.map(function(a,s){return s<o?a+n:a})}return i.join("")};ke.default=Yo});var Pe=A(Re=>{"use strict";Object.defineProperty(Re,"__esModule",{value:!0});var Jo=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),mt=gt(),Zo=_t(),wr=Er(Zo),ta=Q(),ea=Er(ta);function Er(r){return r&&r.__esModule?r:{default:r}}function na(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function ra(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function ia(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var oa=(function(r){ia(t,r);function t(e,n){na(this,t);var i=ra(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n));return i.fontSize=!n.flat&&n.fontSize>n.width*10?n.width*10:n.fontSize,i.guardHeight=n.height+i.fontSize/2+n.textMargin,i}return Jo(t,[{key:"encode",value:function(){return this.options.flat?this.encodeFlat():this.encodeGuarded()}},{key:"leftText",value:function(n,i){return this.text.substr(n,i)}},{key:"leftEncode",value:function(n,i){return(0,wr.default)(n,i)}},{key:"rightText",value:function(n,i){return this.text.substr(n,i)}},{key:"rightEncode",value:function(n,i){return(0,wr.default)(n,i)}},{key:"encodeGuarded",value:function(){var n={fontSize:this.fontSize},i={height:this.guardHeight};return[{data:mt.SIDE_BIN,options:i},{data:this.leftEncode(),text:this.leftText(),options:n},{data:mt.MIDDLE_BIN,options:i},{data:this.rightEncode(),text:this.rightText(),options:n},{data:mt.SIDE_BIN,options:i}]}},{key:"encodeFlat",value:function(){var n=[mt.SIDE_BIN,this.leftEncode(),mt.MIDDLE_BIN,this.rightEncode(),mt.SIDE_BIN];return{data:n.join(""),text:this.text}}}]),t})(ea.default);Re.default=oa});var Sr=A(Me=>{"use strict";Object.defineProperty(Me,"__esModule",{value:!0});var aa=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),Tt=function r(t,e,n){t===null&&(t=Function.prototype);var i=Object.getOwnPropertyDescriptor(t,e);if(i===void 0){var o=Object.getPrototypeOf(t);return o===null?void 0:r(o,e,n)}else{if("value"in i)return i.value;var a=i.get;return a===void 0?void 0:a.call(n)}},sa=gt(),ca=Pe(),la=ua(ca);function ua(r){return r&&r.__esModule?r:{default:r}}function da(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function fa(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function ha(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var $r=function(t){var e=t.substr(0,12).split("").map(function(n){return+n}).reduce(function(n,i,o){return o%2?n+i*3:n+i},0);return(10-e%10)%10},pa=(function(r){ha(t,r);function t(e,n){da(this,t),e.search(/^[0-9]{12}$/)!==-1&&(e+=$r(e));var i=fa(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n));return i.lastChar=n.lastChar,i}return aa(t,[{key:"valid",value:function(){return this.data.search(/^[0-9]{13}$/)!==-1&&+this.data[12]===$r(this.data)}},{key:"leftText",value:function(){return Tt(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"leftText",this).call(this,1,6)}},{key:"leftEncode",value:function(){var n=this.data.substr(1,6),i=sa.EAN13_STRUCTURE[this.data[0]];return Tt(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"leftEncode",this).call(this,n,i)}},{key:"rightText",value:function(){return Tt(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"rightText",this).call(this,7,6)}},{key:"rightEncode",value:function(){var n=this.data.substr(7,6);return Tt(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"rightEncode",this).call(this,n,"RRRRRR")}},{key:"encodeGuarded",value:function(){var n=Tt(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"encodeGuarded",this).call(this);return this.options.displayValue&&(n.unshift({data:"000000000000",text:this.text.substr(0,1),options:{textAlign:"left",fontSize:this.fontSize}}),this.options.lastChar&&(n.push({data:"00"}),n.push({data:"00000",text:this.options.lastChar,options:{fontSize:this.fontSize}}))),n}}]),t})(la.default);Me.default=pa});var Or=A(Le=>{"use strict";Object.defineProperty(Le,"__esModule",{value:!0});var ga=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),ee=function r(t,e,n){t===null&&(t=Function.prototype);var i=Object.getOwnPropertyDescriptor(t,e);if(i===void 0){var o=Object.getPrototypeOf(t);return o===null?void 0:r(o,e,n)}else{if("value"in i)return i.value;var a=i.get;return a===void 0?void 0:a.call(n)}},_a=Pe(),ma=va(_a);function va(r){return r&&r.__esModule?r:{default:r}}function ya(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function ba(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function xa(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var Ar=function(t){var e=t.substr(0,7).split("").map(function(n){return+n}).reduce(function(n,i,o){return o%2?n+i:n+i*3},0);return(10-e%10)%10},wa=(function(r){xa(t,r);function t(e,n){return ya(this,t),e.search(/^[0-9]{7}$/)!==-1&&(e+=Ar(e)),ba(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n))}return ga(t,[{key:"valid",value:function(){return this.data.search(/^[0-9]{8}$/)!==-1&&+this.data[7]===Ar(this.data)}},{key:"leftText",value:function(){return ee(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"leftText",this).call(this,0,4)}},{key:"leftEncode",value:function(){var n=this.data.substr(0,4);return ee(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"leftEncode",this).call(this,n,"LLLL")}},{key:"rightText",value:function(){return ee(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"rightText",this).call(this,4,4)}},{key:"rightEncode",value:function(){var n=this.data.substr(4,4);return ee(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"rightEncode",this).call(this,n,"RRRR")}}]),t})(ma.default);Le.default=wa});var Tr=A(De=>{"use strict";Object.defineProperty(De,"__esModule",{value:!0});var Ea=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),$a=gt(),Sa=_t(),Aa=Cr(Sa),Oa=Q(),Ca=Cr(Oa);function Cr(r){return r&&r.__esModule?r:{default:r}}function Ta(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function ka(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function Ra(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var Pa=function(t){var e=t.split("").map(function(n){return+n}).reduce(function(n,i,o){return o%2?n+i*9:n+i*3},0);return e%10},Ma=(function(r){Ra(t,r);function t(e,n){return Ta(this,t),ka(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n))}return Ea(t,[{key:"valid",value:function(){return this.data.search(/^[0-9]{5}$/)!==-1}},{key:"encode",value:function(){var n=$a.EAN5_STRUCTURE[Pa(this.data)];return{data:"1011"+(0,Aa.default)(this.data,n,"01"),text:this.text}}}]),t})(Ca.default);De.default=Ma});var Rr=A(Be=>{"use strict";Object.defineProperty(Be,"__esModule",{value:!0});var La=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),Da=gt(),Ba=_t(),Ia=kr(Ba),Na=Q(),Ha=kr(Na);function kr(r){return r&&r.__esModule?r:{default:r}}function qa(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function Ua(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function ja(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var za=(function(r){ja(t,r);function t(e,n){return qa(this,t),Ua(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n))}return La(t,[{key:"valid",value:function(){return this.data.search(/^[0-9]{2}$/)!==-1}},{key:"encode",value:function(){var n=Da.EAN2_STRUCTURE[parseInt(this.data)%4];return{data:"1011"+(0,Ia.default)(this.data,n,"01"),text:this.text}}}]),t})(Ha.default);Be.default=za});var Ne=A(ne=>{"use strict";Object.defineProperty(ne,"__esModule",{value:!0});var Ga=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})();ne.checksum=Ie;var Fa=_t(),vt=Pr(Fa),Va=Q(),Xa=Pr(Va);function Pr(r){return r&&r.__esModule?r:{default:r}}function Ka(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function Wa(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function Qa(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var Ya=(function(r){Qa(t,r);function t(e,n){Ka(this,t),e.search(/^[0-9]{11}$/)!==-1&&(e+=Ie(e));var i=Wa(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n));return i.displayValue=n.displayValue,n.fontSize>n.width*10?i.fontSize=n.width*10:i.fontSize=n.fontSize,i.guardHeight=n.height+i.fontSize/2+n.textMargin,i}return Ga(t,[{key:"valid",value:function(){return this.data.search(/^[0-9]{12}$/)!==-1&&this.data[11]==Ie(this.data)}},{key:"encode",value:function(){return this.options.flat?this.flatEncoding():this.guardedEncoding()}},{key:"flatEncoding",value:function(){var n="";return n+="101",n+=(0,vt.default)(this.data.substr(0,6),"LLLLLL"),n+="01010",n+=(0,vt.default)(this.data.substr(6,6),"RRRRRR"),n+="101",{data:n,text:this.text}}},{key:"guardedEncoding",value:function(){var n=[];return this.displayValue&&n.push({data:"00000000",text:this.text.substr(0,1),options:{textAlign:"left",fontSize:this.fontSize}}),n.push({data:"101"+(0,vt.default)(this.data[0],"L"),options:{height:this.guardHeight}}),n.push({data:(0,vt.default)(this.data.substr(1,5),"LLLLL"),text:this.text.substr(1,5),options:{fontSize:this.fontSize}}),n.push({data:"01010",options:{height:this.guardHeight}}),n.push({data:(0,vt.default)(this.data.substr(6,5),"RRRRR"),text:this.text.substr(6,5),options:{fontSize:this.fontSize}}),n.push({data:(0,vt.default)(this.data[11],"R")+"101",options:{height:this.guardHeight}}),this.displayValue&&n.push({data:"00000000",text:this.text.substr(11,1),options:{textAlign:"right",fontSize:this.fontSize}}),n}}]),t})(Xa.default);function Ie(r){var t=0,e;for(e=1;e<11;e+=2)t+=parseInt(r[e]);for(e=0;e<11;e+=2)t+=parseInt(r[e])*3;return(10-t%10)%10}ne.default=Ya});var Dr=A(qe=>{"use strict";Object.defineProperty(qe,"__esModule",{value:!0});var Ja=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),Za=_t(),ts=Lr(Za),es=Q(),ns=Lr(es),rs=Ne();function Lr(r){return r&&r.__esModule?r:{default:r}}function is(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function He(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function os(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var as=["XX00000XXX","XX10000XXX","XX20000XXX","XXX00000XX","XXXX00000X","XXXXX00005","XXXXX00006","XXXXX00007","XXXXX00008","XXXXX00009"],ss=[["EEEOOO","OOOEEE"],["EEOEOO","OOEOEE"],["EEOOEO","OOEEOE"],["EEOOOE","OOEEEO"],["EOEEOO","OEOOEE"],["EOOEEO","OEEOOE"],["EOOOEE","OEEEOO"],["EOEOEO","OEOEOE"],["EOEOOE","OEOEEO"],["EOOEOE","OEEOEO"]],cs=(function(r){os(t,r);function t(e,n){is(this,t);var i=He(this,(t.__proto__||Object.getPrototypeOf(t)).call(this,e,n));if(i.isValid=!1,e.search(/^[0-9]{6}$/)!==-1)i.middleDigits=e,i.upcA=Mr(e,"0"),i.text=n.text||""+i.upcA[0]+e+i.upcA[i.upcA.length-1],i.isValid=!0;else if(e.search(/^[01][0-9]{7}$/)!==-1)if(i.middleDigits=e.substring(1,e.length-1),i.upcA=Mr(i.middleDigits,e[0]),i.upcA[i.upcA.length-1]===e[e.length-1])i.isValid=!0;else return He(i);else return He(i);return i.displayValue=n.displayValue,n.fontSize>n.width*10?i.fontSize=n.width*10:i.fontSize=n.fontSize,i.guardHeight=n.height+i.fontSize/2+n.textMargin,i}return Ja(t,[{key:"valid",value:function(){return this.isValid}},{key:"encode",value:function(){return this.options.flat?this.flatEncoding():this.guardedEncoding()}},{key:"flatEncoding",value:function(){var n="";return n+="101",n+=this.encodeMiddleDigits(),n+="010101",{data:n,text:this.text}}},{key:"guardedEncoding",value:function(){var n=[];return this.displayValue&&n.push({data:"00000000",text:this.text[0],options:{textAlign:"left",fontSize:this.fontSize}}),n.push({data:"101",options:{height:this.guardHeight}}),n.push({data:this.encodeMiddleDigits(),text:this.text.substring(1,7),options:{fontSize:this.fontSize}}),n.push({data:"010101",options:{height:this.guardHeight}}),this.displayValue&&n.push({data:"00000000",text:this.text[7],options:{textAlign:"right",fontSize:this.fontSize}}),n}},{key:"encodeMiddleDigits",value:function(){var n=this.upcA[0],i=this.upcA[this.upcA.length-1],o=ss[parseInt(i)][parseInt(n)];return(0,ts.default)(this.middleDigits,o)}}]),t})(ns.default);function Mr(r,t){for(var e=parseInt(r[r.length-1]),n=as[e],i="",o=0,a=0;a<n.length;a++){var s=n[a];s==="X"?i+=r[o++]:i+=s}return i=""+t+i,""+i+(0,rs.checksum)(i)}qe.default=cs});var Br=A(D=>{"use strict";Object.defineProperty(D,"__esModule",{value:!0});D.UPCE=D.UPC=D.EAN2=D.EAN5=D.EAN8=D.EAN13=void 0;var ls=Sr(),us=yt(ls),ds=Or(),fs=yt(ds),hs=Tr(),ps=yt(hs),gs=Rr(),_s=yt(gs),ms=Ne(),vs=yt(ms),ys=Dr(),bs=yt(ys);function yt(r){return r&&r.__esModule?r:{default:r}}D.EAN13=us.default;D.EAN8=fs.default;D.EAN5=ps.default;D.EAN2=_s.default;D.UPC=vs.default;D.UPCE=bs.default});var Ir=A(je=>{"use strict";Object.defineProperty(je,"__esModule",{value:!0});var xs=ir(),ws=xr(),Ue=Br();je.default={CODE39:xs.CODE39,CODE128:ws.CODE128,EAN13:Ue.EAN13,EAN8:Ue.EAN8,UPC:Ue.UPC}});var kt=A(ze=>{"use strict";Object.defineProperty(ze,"__esModule",{value:!0});var Es=Object.assign||function(r){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n])}return r};ze.default=function(r,t){return Es({},r,t)}});var Nr=A(Ge=>{"use strict";Object.defineProperty(Ge,"__esModule",{value:!0});Ge.default=$s;function $s(r){var t=[];function e(n){if(Array.isArray(n))for(var i=0;i<n.length;i++)e(n[i]);else n.text=n.text||"",n.data=n.data||"",t.push(n)}return e(r),t}});var Hr=A(Fe=>{"use strict";Object.defineProperty(Fe,"__esModule",{value:!0});Fe.default=Ss;function Ss(r){return r.marginTop=r.marginTop||r.margin,r.marginBottom=r.marginBottom||r.margin,r.marginRight=r.marginRight||r.margin,r.marginLeft=r.marginLeft||r.margin,r}});var Xe=A(Ve=>{"use strict";Object.defineProperty(Ve,"__esModule",{value:!0});Ve.default=As;function As(r){var t=["width","height","textMargin","fontSize","margin","marginTop","marginBottom","marginLeft","marginRight"];for(var e in t)t.hasOwnProperty(e)&&(e=t[e],typeof r[e]=="string"&&(r[e]=parseInt(r[e],10)));return typeof r.displayValue=="string"&&(r.displayValue=r.displayValue!="false"),r}});var We=A(Ke=>{"use strict";Object.defineProperty(Ke,"__esModule",{value:!0});var Os={width:2,height:100,format:"auto",displayValue:!0,fontOptions:"",font:"monospace",text:void 0,textAlign:"center",textPosition:"bottom",textMargin:2,fontSize:20,background:"#ffffff",lineColor:"#000000",margin:10,marginTop:void 0,marginBottom:void 0,marginLeft:void 0,marginRight:void 0,valid:function(){}};Ke.default=Os});var jr=A(Qe=>{"use strict";Object.defineProperty(Qe,"__esModule",{value:!0});var Cs=Xe(),Ts=Ur(Cs),ks=We(),qr=Ur(ks);function Ur(r){return r&&r.__esModule?r:{default:r}}function Rs(r){var t={};for(var e in qr.default)qr.default.hasOwnProperty(e)&&(r.hasAttribute("jsbarcode-"+e.toLowerCase())&&(t[e]=r.getAttribute("jsbarcode-"+e.toLowerCase())),r.hasAttribute("data-"+e.toLowerCase())&&(t[e]=r.getAttribute("data-"+e.toLowerCase())));return t.value=r.getAttribute("jsbarcode-value")||r.getAttribute("data-value"),t=(0,Ts.default)(t),t}Qe.default=Rs});var Ye=A(q=>{"use strict";Object.defineProperty(q,"__esModule",{value:!0});q.getTotalWidthOfEncodings=q.calculateEncodingAttributes=q.getBarcodePadding=q.getEncodingHeight=q.getMaximumHeightOfEncodings=void 0;var Ps=kt(),Ms=Ls(Ps);function Ls(r){return r&&r.__esModule?r:{default:r}}function zr(r,t){return t.height+(t.displayValue&&r.text.length>0?t.fontSize+t.textMargin:0)+t.marginTop+t.marginBottom}function Gr(r,t,e){if(e.displayValue&&t<r){if(e.textAlign=="center")return Math.floor((r-t)/2);if(e.textAlign=="left")return 0;if(e.textAlign=="right")return Math.floor(r-t)}return 0}function Ds(r,t,e){for(var n=0;n<r.length;n++){var i=r[n],o=(0,Ms.default)(t,i.options),a;o.displayValue?a=Ns(i.text,o,e):a=0;var s=i.data.length*o.width;i.width=Math.ceil(Math.max(a,s)),i.height=zr(i,o),i.barcodePadding=Gr(a,s,o)}}function Bs(r){for(var t=0,e=0;e<r.length;e++)t+=r[e].width;return t}function Is(r){for(var t=0,e=0;e<r.length;e++)r[e].height>t&&(t=r[e].height);return t}function Ns(r,t,e){var n;if(e)n=e;else if(typeof document<"u")n=document.createElement("canvas").getContext("2d");else return 0;n.font=t.fontOptions+" "+t.fontSize+"px "+t.font;var i=n.measureText(r);if(!i)return 0;var o=i.width;return o}q.getMaximumHeightOfEncodings=Is;q.getEncodingHeight=zr;q.getBarcodePadding=Gr;q.calculateEncodingAttributes=Ds;q.getTotalWidthOfEncodings=Bs});var Fr=A(Ze=>{"use strict";Object.defineProperty(Ze,"__esModule",{value:!0});var Hs=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),qs=kt(),Us=js(qs),Je=Ye();function js(r){return r&&r.__esModule?r:{default:r}}function zs(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}var Gs=(function(){function r(t,e,n){zs(this,r),this.canvas=t,this.encodings=e,this.options=n}return Hs(r,[{key:"render",value:function(){if(!this.canvas.getContext)throw new Error("The browser does not support canvas.");this.prepareCanvas();for(var e=0;e<this.encodings.length;e++){var n=(0,Us.default)(this.options,this.encodings[e].options);this.drawCanvasBarcode(n,this.encodings[e]),this.drawCanvasText(n,this.encodings[e]),this.moveCanvasDrawing(this.encodings[e])}this.restoreCanvas()}},{key:"prepareCanvas",value:function(){var e=this.canvas.getContext("2d");e.save(),(0,Je.calculateEncodingAttributes)(this.encodings,this.options,e);var n=(0,Je.getTotalWidthOfEncodings)(this.encodings),i=(0,Je.getMaximumHeightOfEncodings)(this.encodings);this.canvas.width=n+this.options.marginLeft+this.options.marginRight,this.canvas.height=i,e.clearRect(0,0,this.canvas.width,this.canvas.height),this.options.background&&(e.fillStyle=this.options.background,e.fillRect(0,0,this.canvas.width,this.canvas.height)),e.translate(this.options.marginLeft,0)}},{key:"drawCanvasBarcode",value:function(e,n){var i=this.canvas.getContext("2d"),o=n.data,a;e.textPosition=="top"?a=e.marginTop+e.fontSize+e.textMargin:a=e.marginTop,i.fillStyle=e.lineColor;for(var s=0;s<o.length;s++){var c=s*e.width+n.barcodePadding;o[s]==="1"?i.fillRect(c,a,e.width,e.height):o[s]&&i.fillRect(c,a,e.width,e.height*o[s])}}},{key:"drawCanvasText",value:function(e,n){var i=this.canvas.getContext("2d"),o=e.fontOptions+" "+e.fontSize+"px "+e.font;if(e.displayValue){var a,s;e.textPosition=="top"?s=e.marginTop+e.fontSize-e.textMargin:s=e.height+e.textMargin+e.marginTop+e.fontSize,i.font=o,e.textAlign=="left"||n.barcodePadding>0?(a=0,i.textAlign="left"):e.textAlign=="right"?(a=n.width-1,i.textAlign="right"):(a=n.width/2,i.textAlign="center"),i.fillText(n.text,a,s)}}},{key:"moveCanvasDrawing",value:function(e){var n=this.canvas.getContext("2d");n.translate(e.width,0)}},{key:"restoreCanvas",value:function(){var e=this.canvas.getContext("2d");e.restore()}}]),r})();Ze.default=Gs});var Vr=A(en=>{"use strict";Object.defineProperty(en,"__esModule",{value:!0});var Fs=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})(),Vs=kt(),Xs=Ks(Vs),tn=Ye();function Ks(r){return r&&r.__esModule?r:{default:r}}function Ws(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}var re="http://www.w3.org/2000/svg",Qs=(function(){function r(t,e,n){Ws(this,r),this.svg=t,this.encodings=e,this.options=n,this.document=n.xmlDocument||document}return Fs(r,[{key:"render",value:function(){var e=this.options.marginLeft;this.prepareSVG();for(var n=0;n<this.encodings.length;n++){var i=this.encodings[n],o=(0,Xs.default)(this.options,i.options),a=this.createGroup(e,o.marginTop,this.svg);this.setGroupOptions(a,o),this.drawSvgBarcode(a,o,i),this.drawSVGText(a,o,i),e+=i.width}}},{key:"prepareSVG",value:function(){for(;this.svg.firstChild;)this.svg.removeChild(this.svg.firstChild);(0,tn.calculateEncodingAttributes)(this.encodings,this.options);var e=(0,tn.getTotalWidthOfEncodings)(this.encodings),n=(0,tn.getMaximumHeightOfEncodings)(this.encodings),i=e+this.options.marginLeft+this.options.marginRight;this.setSvgAttributes(i,n),this.options.background&&this.drawRect(0,0,i,n,this.svg).setAttribute("fill",this.options.background)}},{key:"drawSvgBarcode",value:function(e,n,i){var o=i.data,a;n.textPosition=="top"?a=n.fontSize+n.textMargin:a=0;for(var s=0,c=0,l=0;l<o.length;l++)c=l*n.width+i.barcodePadding,o[l]==="1"?s++:s>0&&(this.drawRect(c-n.width*s,a,n.width*s,n.height,e),s=0);s>0&&this.drawRect(c-n.width*(s-1),a,n.width*s,n.height,e)}},{key:"drawSVGText",value:function(e,n,i){var o=this.document.createElementNS(re,"text");if(n.displayValue){var a,s;o.setAttribute("font-family",n.font),o.setAttribute("font-size",n.fontSize),n.fontOptions.includes("bold")&&o.setAttribute("font-weight","bold"),n.fontOptions.includes("italic")&&o.setAttribute("font-style","italic"),n.textPosition=="top"?s=n.fontSize-n.textMargin:s=n.height+n.textMargin+n.fontSize,n.textAlign=="left"||i.barcodePadding>0?(a=0,o.setAttribute("text-anchor","start")):n.textAlign=="right"?(a=i.width-1,o.setAttribute("text-anchor","end")):(a=i.width/2,o.setAttribute("text-anchor","middle")),o.setAttribute("x",a),o.setAttribute("y",s),o.appendChild(this.document.createTextNode(i.text)),e.appendChild(o)}}},{key:"setSvgAttributes",value:function(e,n){var i=this.svg;i.setAttribute("width",e+"px"),i.setAttribute("height",n+"px"),i.setAttribute("x","0px"),i.setAttribute("y","0px"),i.setAttribute("viewBox","0 0 "+e+" "+n),i.setAttribute("xmlns",re),i.setAttribute("version","1.1")}},{key:"createGroup",value:function(e,n,i){var o=this.document.createElementNS(re,"g");return o.setAttribute("transform","translate("+e+", "+n+")"),i.appendChild(o),o}},{key:"setGroupOptions",value:function(e,n){e.setAttribute("fill",n.lineColor)}},{key:"drawRect",value:function(e,n,i,o,a){var s=this.document.createElementNS(re,"rect");return s.setAttribute("x",e),s.setAttribute("y",n),s.setAttribute("width",i),s.setAttribute("height",o),a.appendChild(s),s}}]),r})();en.default=Qs});var Xr=A(nn=>{"use strict";Object.defineProperty(nn,"__esModule",{value:!0});var Ys=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})();function Js(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}var Zs=(function(){function r(t,e,n){Js(this,r),this.object=t,this.encodings=e,this.options=n}return Ys(r,[{key:"render",value:function(){this.object.encodings=this.encodings}}]),r})();nn.default=Zs});var Kr=A(on=>{"use strict";Object.defineProperty(on,"__esModule",{value:!0});var tc=Fr(),ec=rn(tc),nc=Vr(),rc=rn(nc),ic=Xr(),oc=rn(ic);function rn(r){return r&&r.__esModule?r:{default:r}}on.default={CanvasRenderer:ec.default,SVGRenderer:rc.default,ObjectRenderer:oc.default}});var ln=A(Rt=>{"use strict";Object.defineProperty(Rt,"__esModule",{value:!0});function an(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}function sn(r,t){if(!r)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&(typeof t=="object"||typeof t=="function")?t:r}function cn(r,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof t);r.prototype=Object.create(t&&t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(r,t):r.__proto__=t)}var ac=(function(r){cn(t,r);function t(e,n){an(this,t);var i=sn(this,(t.__proto__||Object.getPrototypeOf(t)).call(this));return i.name="InvalidInputException",i.symbology=e,i.input=n,i.message='"'+i.input+'" is not a valid input for '+i.symbology,i}return t})(Error),sc=(function(r){cn(t,r);function t(){an(this,t);var e=sn(this,(t.__proto__||Object.getPrototypeOf(t)).call(this));return e.name="InvalidElementException",e.message="Not supported type to render on",e}return t})(Error),cc=(function(r){cn(t,r);function t(){an(this,t);var e=sn(this,(t.__proto__||Object.getPrototypeOf(t)).call(this));return e.name="NoElementException",e.message="No element to render on.",e}return t})(Error);Rt.InvalidInputException=ac;Rt.InvalidElementException=sc;Rt.NoElementException=cc});var Qr=A(fn=>{"use strict";Object.defineProperty(fn,"__esModule",{value:!0});var lc=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},uc=jr(),un=Wr(uc),dc=Kr(),Pt=Wr(dc),fc=ln();function Wr(r){return r&&r.__esModule?r:{default:r}}function dn(r){if(typeof r=="string")return hc(r);if(Array.isArray(r)){for(var t=[],e=0;e<r.length;e++)t.push(dn(r[e]));return t}else{if(typeof HTMLCanvasElement<"u"&&r instanceof HTMLImageElement)return pc(r);if(r&&r.nodeName&&r.nodeName.toLowerCase()==="svg"||typeof SVGElement<"u"&&r instanceof SVGElement)return{element:r,options:(0,un.default)(r),renderer:Pt.default.SVGRenderer};if(typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement)return{element:r,options:(0,un.default)(r),renderer:Pt.default.CanvasRenderer};if(r&&r.getContext)return{element:r,renderer:Pt.default.CanvasRenderer};if(r&&(typeof r>"u"?"undefined":lc(r))==="object"&&!r.nodeName)return{element:r,renderer:Pt.default.ObjectRenderer};throw new fc.InvalidElementException}}function hc(r){var t=document.querySelectorAll(r);if(t.length!==0){for(var e=[],n=0;n<t.length;n++)e.push(dn(t[n]));return e}}function pc(r){var t=document.createElement("canvas");return{element:t,options:(0,un.default)(r),renderer:Pt.default.CanvasRenderer,afterRender:function(){r.setAttribute("src",t.toDataURL())}}}fn.default=dn});var Yr=A(hn=>{"use strict";Object.defineProperty(hn,"__esModule",{value:!0});var gc=(function(){function r(t,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}return function(t,e,n){return e&&r(t.prototype,e),n&&r(t,n),t}})();function _c(r,t){if(!(r instanceof t))throw new TypeError("Cannot call a class as a function")}var mc=(function(){function r(t){_c(this,r),this.api=t}return gc(r,[{key:"handleCatch",value:function(e){if(e.name==="InvalidInputException")if(this.api._options.valid!==this.api._defaults.valid)this.api._options.valid(!1);else throw e.message;else throw e;this.api.render=function(){}}},{key:"wrapBarcodeCall",value:function(e){try{var n=e.apply(void 0,arguments);return this.api._options.valid(!0),n}catch(i){return this.handleCatch(i),this.api}}}]),r})();hn.default=mc});var oi=A((Mu,ii)=>{"use strict";var vc=Ir(),ct=Z(vc),yc=kt(),Mt=Z(yc),bc=Nr(),Zr=Z(bc),xc=Hr(),Jr=Z(xc),wc=Qr(),Ec=Z(wc),$c=Xe(),Sc=Z($c),Ac=Yr(),Oc=Z(Ac),ti=ln(),Cc=We(),ei=Z(Cc);function Z(r){return r&&r.__esModule?r:{default:r}}var K=function(){},ie=function(t,e,n){var i=new K;if(typeof t>"u")throw Error("No element to render on was provided.");return i._renderProperties=(0,Ec.default)(t),i._encodings=[],i._options=ei.default,i._errorHandler=new Oc.default(i),typeof e<"u"&&(n=n||{},n.format||(n.format=ri()),i.options(n)[n.format](e,n).render()),i};ie.getModule=function(r){return ct.default[r]};for(pn in ct.default)ct.default.hasOwnProperty(pn)&&Tc(ct.default,pn);var pn;function Tc(r,t){K.prototype[t]=K.prototype[t.toUpperCase()]=K.prototype[t.toLowerCase()]=function(e,n){var i=this;return i._errorHandler.wrapBarcodeCall(function(){n.text=typeof n.text>"u"?void 0:""+n.text;var o=(0,Mt.default)(i._options,n);o=(0,Sc.default)(o);var a=r[t],s=ni(e,a,o);return i._encodings.push(s),i})}}function ni(r,t,e){r=""+r;var n=new t(r,e);if(!n.valid())throw new ti.InvalidInputException(n.constructor.name,r);var i=n.encode();i=(0,Zr.default)(i);for(var o=0;o<i.length;o++)i[o].options=(0,Mt.default)(e,i[o].options);return i}function ri(){return ct.default.CODE128?"CODE128":Object.keys(ct.default)[0]}K.prototype.options=function(r){return this._options=(0,Mt.default)(this._options,r),this};K.prototype.blank=function(r){var t=new Array(r+1).join("0");return this._encodings.push({data:t}),this};K.prototype.init=function(){if(this._renderProperties){Array.isArray(this._renderProperties)||(this._renderProperties=[this._renderProperties]);var r;for(var t in this._renderProperties){r=this._renderProperties[t];var e=(0,Mt.default)(this._options,r.options);e.format=="auto"&&(e.format=ri()),this._errorHandler.wrapBarcodeCall(function(){var n=e.value,i=ct.default[e.format.toUpperCase()],o=ni(n,i,e);gn(r,o,e)})}}};K.prototype.render=function(){if(!this._renderProperties)throw new ti.NoElementException;if(Array.isArray(this._renderProperties))for(var r=0;r<this._renderProperties.length;r++)gn(this._renderProperties[r],this._encodings,this._options);else gn(this._renderProperties,this._encodings,this._options);return this};K.prototype._defaults=ei.default;function gn(r,t,e){t=(0,Zr.default)(t);for(var n=0;n<t.length;n++)t[n].options=(0,Mt.default)(e,t[n].options),(0,Jr.default)(t[n].options);(0,Jr.default)(e);var i=r.renderer,o=new i(r.element,t,e);o.render(),r.afterRender&&r.afterRender()}typeof window<"u"&&(window.JsBarcode=ie);typeof jQuery<"u"&&(jQuery.fn.JsBarcode=function(r,t){var e=[];return jQuery(this).each(function(){e.push(this)}),ie(e,r,t)});ii.exports=ie});var Bt=globalThis,It=Bt.ShadowRoot&&(Bt.ShadyCSS===void 0||Bt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,se=Symbol(),xn=new WeakMap,xt=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==se)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(It&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=xn.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&xn.set(e,t))}return t}toString(){return this.cssText}},wn=r=>new xt(typeof r=="string"?r:r+"",void 0,se),G=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((n,i,o)=>n+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new xt(e,r,se)},En=(r,t)=>{if(It)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let n=document.createElement("style"),i=Bt.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,r.appendChild(n)}},ce=It?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return wn(e)})(r):r;var{is:$i,defineProperty:Si,getOwnPropertyDescriptor:Ai,getOwnPropertyNames:Oi,getOwnPropertySymbols:Ci,getPrototypeOf:Ti}=Object,Nt=globalThis,$n=Nt.trustedTypes,ki=$n?$n.emptyScript:"",Ri=Nt.reactiveElementPolyfillSupport,wt=(r,t)=>r,le={toAttribute(r,t){switch(t){case Boolean:r=r?ki:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},An=(r,t)=>!$i(r,t),Sn={attribute:!0,type:String,converter:le,reflect:!1,useDefault:!1,hasChanged:An};Symbol.metadata??=Symbol("metadata"),Nt.litPropertyMetadata??=new WeakMap;var F=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Sn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Si(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){let{get:i,set:o}=Ai(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let s=i?.call(this);o?.call(this,a),this.requestUpdate(t,s,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Sn}static _$Ei(){if(this.hasOwnProperty(wt("elementProperties")))return;let t=Ti(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(wt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(wt("properties"))){let e=this.properties,n=[...Oi(e),...Ci(e)];for(let i of n)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[n,i]of e)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let i=this._$Eu(e,n);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let i of n)e.unshift(ce(i))}else t!==void 0&&e.push(ce(t));return e}static _$Eu(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return En(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){let n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===!0){let o=(n.converter?.toAttribute!==void 0?n.converter:le).toAttribute(e,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=n.getPropertyOptions(i),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:le;this._$Em=i;let s=a.fromAttribute(e,o.type);this[i]=s??this._$Ej?.get(i)??s,this._$Em=null}}requestUpdate(t,e,n,i=!1,o){if(t!==void 0){let a=this.constructor;if(i===!1&&(o=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??An)(o,e)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:i,wrapped:o},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),o!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,o]of n){let{wrapped:a}=o,s=this[i];a!==!0||this._$AL.has(i)||s===void 0||this.C(i,void 0,o,s)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};F.elementStyles=[],F.shadowRootOptions={mode:"open"},F[wt("elementProperties")]=new Map,F[wt("finalized")]=new Map,Ri?.({ReactiveElement:F}),(Nt.reactiveElementVersions??=[]).push("2.1.2");var de=globalThis,On=r=>r,Ht=de.trustedTypes,Cn=Ht?Ht.createPolicy("lit-html",{createHTML:r=>r}):void 0,fe="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,he="?"+V,Pi=`<${he}>`,ot=document,$t=()=>ot.createComment(""),St=r=>r===null||typeof r!="object"&&typeof r!="function",pe=Array.isArray,Ln=r=>pe(r)||typeof r?.[Symbol.iterator]=="function",ue=`[ 	
\f\r]`,Et=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Tn=/-->/g,kn=/>/g,rt=RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Rn=/'/g,Pn=/"/g,Dn=/^(?:script|style|textarea|title)$/i,ge=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),x=ge(1),Fc=ge(2),Vc=ge(3),X=Symbol.for("lit-noChange"),E=Symbol.for("lit-nothing"),Mn=new WeakMap,it=ot.createTreeWalker(ot,129);function Bn(r,t){if(!pe(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Cn!==void 0?Cn.createHTML(t):t}var In=(r,t)=>{let e=r.length-1,n=[],i,o=t===2?"<svg>":t===3?"<math>":"",a=Et;for(let s=0;s<e;s++){let c=r[s],l,g,u=-1,p=0;for(;p<c.length&&(a.lastIndex=p,g=a.exec(c),g!==null);)p=a.lastIndex,a===Et?g[1]==="!--"?a=Tn:g[1]!==void 0?a=kn:g[2]!==void 0?(Dn.test(g[2])&&(i=RegExp("</"+g[2],"g")),a=rt):g[3]!==void 0&&(a=rt):a===rt?g[0]===">"?(a=i??Et,u=-1):g[1]===void 0?u=-2:(u=a.lastIndex-g[2].length,l=g[1],a=g[3]===void 0?rt:g[3]==='"'?Pn:Rn):a===Pn||a===Rn?a=rt:a===Tn||a===kn?a=Et:(a=rt,i=void 0);let y=a===rt&&r[s+1].startsWith("/>")?" ":"";o+=a===Et?c+Pi:u>=0?(n.push(l),c.slice(0,u)+fe+c.slice(u)+V+y):c+V+(u===-2?s:y)}return[Bn(r,o+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},At=class r{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let o=0,a=0,s=t.length-1,c=this.parts,[l,g]=In(t,e);if(this.el=r.createElement(l,n),it.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=it.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(fe)){let p=g[a++],y=i.getAttribute(u).split(V),S=/([.?@])?(.*)/.exec(p);c.push({type:1,index:o,name:S[2],strings:y,ctor:S[1]==="."?Ut:S[1]==="?"?jt:S[1]==="@"?zt:st}),i.removeAttribute(u)}else u.startsWith(V)&&(c.push({type:6,index:o}),i.removeAttribute(u));if(Dn.test(i.tagName)){let u=i.textContent.split(V),p=u.length-1;if(p>0){i.textContent=Ht?Ht.emptyScript:"";for(let y=0;y<p;y++)i.append(u[y],$t()),it.nextNode(),c.push({type:2,index:++o});i.append(u[p],$t())}}}else if(i.nodeType===8)if(i.data===he)c.push({type:2,index:o});else{let u=-1;for(;(u=i.data.indexOf(V,u+1))!==-1;)c.push({type:7,index:o}),u+=V.length-1}o++}}static createElement(t,e){let n=ot.createElement("template");return n.innerHTML=t,n}};function at(r,t,e=r,n){if(t===X)return t;let i=n!==void 0?e._$Co?.[n]:e._$Cl,o=St(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,e,n)),n!==void 0?(e._$Co??=[])[n]=i:e._$Cl=i),i!==void 0&&(t=at(r,i._$AS(r,t.values),i,n)),t}var qt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:n}=this._$AD,i=(t?.creationScope??ot).importNode(e,!0);it.currentNode=i;let o=it.nextNode(),a=0,s=0,c=n[0];for(;c!==void 0;){if(a===c.index){let l;c.type===2?l=new ut(o,o.nextSibling,this,t):c.type===1?l=new c.ctor(o,c.name,c.strings,this,t):c.type===6&&(l=new Gt(o,this,t)),this._$AV.push(l),c=n[++s]}a!==c?.index&&(o=it.nextNode(),a++)}return it.currentNode=ot,i}p(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},ut=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,n,i){this.type=2,this._$AH=E,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=at(this,t,e),St(t)?t===E||t==null||t===""?(this._$AH!==E&&this._$AR(),this._$AH=E):t!==this._$AH&&t!==X&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ln(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==E&&St(this._$AH)?this._$AA.nextSibling.data=t:this.T(ot.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=At.createElement(Bn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new qt(i,this),a=o.u(this.options);o.p(e),this.T(a),this._$AH=o}}_$AC(t){let e=Mn.get(t.strings);return e===void 0&&Mn.set(t.strings,e=new At(t)),e}k(t){pe(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let o of t)i===e.length?e.push(n=new r(this.O($t()),this.O($t()),this,this.options)):n=e[i],n._$AI(o),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let n=On(t).nextSibling;On(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},st=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,i,o){this.type=1,this._$AH=E,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=E}_$AI(t,e=this,n,i){let o=this.strings,a=!1;if(o===void 0)t=at(this,t,e,0),a=!St(t)||t!==this._$AH&&t!==X,a&&(this._$AH=t);else{let s=t,c,l;for(t=o[0],c=0;c<o.length-1;c++)l=at(this,s[n+c],e,c),l===X&&(l=this._$AH[c]),a||=!St(l)||l!==this._$AH[c],l===E?t=E:t!==E&&(t+=(l??"")+o[c+1]),this._$AH[c]=l}a&&!i&&this.j(t)}j(t){t===E?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ut=class extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===E?void 0:t}},jt=class extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==E)}},zt=class extends st{constructor(t,e,n,i,o){super(t,e,n,i,o),this.type=5}_$AI(t,e=this){if((t=at(this,t,e,0)??E)===X)return;let n=this._$AH,i=t===E&&n!==E||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==E&&(n===E||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Gt=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){at(this,t)}},Nn={M:fe,P:V,A:he,C:1,L:In,R:qt,D:Ln,V:at,I:ut,H:st,N:jt,U:zt,B:Ut,F:Gt},Mi=de.litHtmlPolyfillSupport;Mi?.(At,ut),(de.litHtmlVersions??=[]).push("3.3.3");var Hn=(r,t,e)=>{let n=e?.renderBefore??t,i=n._$litPart$;if(i===void 0){let o=e?.renderBefore??null;n._$litPart$=i=new ut(t.insertBefore($t(),o),o,void 0,e??{})}return i._$AI(r),i};var _e=globalThis,H=class extends F{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Hn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return X}};H._$litElement$=!0,H.finalized=!0,_e.litElementHydrateSupport?.({LitElement:H});var Li=_e.litElementPolyfillSupport;Li?.({LitElement:H});(_e.litElementVersions??=[]).push("4.2.2");var f={cardName:"Trolley",cardDescription:"Shared shopping list with shop tabs, aisle sorting and loyalty cards.",all:"All",anyShop:"Any shop",addPlaceholder:"Add an item\u2026",add:"Add",shopFor:"Shop for new item",empty:"Nothing on the list. Time for a cuppa.",emptyShop:"Nothing to buy here.",loading:"Loading your list\u2026",inTrolley:r=>`In the trolley (${r})`,clear:"Clear",clearDoneConfirm:"Remove all ticked items?",check:"Tick off",uncheck:"Put back on the list",addedBy:r=>`Added by ${r}`,removed:r=>`Removed \u201C${r}\u201D`,undo:"Undo",cleared:"Cleared ticked items",error:r=>`Something went wrong: ${r}`,shopMode:"Shop mode",exitShopMode:"Leave shop mode",settings:"Settings",close:"Close",save:"Save",cancel:"Cancel",delete:"Delete",remove:"Remove",edit:"Edit",moveUp:"Move up",moveDown:"Move down",editItem:"Edit item",name:"Name",quantity:"Quantity",quantityPlaceholder:"e.g. 2 pints",note:"Note",notePlaceholder:"e.g. the big one",shop:"Shop",section:"Section",sectionLearnHint:"Trolley will remember this section next time.",tabShops:"Shops",tabSections:"Sections",tabCards:"Loyalty cards",addShop:"Add a shop",addFromPresets:"UK shops",addCustomShop:"Custom shop",customShopName:"Shop name",colour:"Colour",sectionOrder:"Aisle order",sectionOrderHint:"Order the sections as you walk round the shop.",removeShopConfirm:r=>`Remove ${r}? Its items will move to \u201CAny shop\u201D.`,noShops:"No shops yet. Add one to get shop tabs and aisle order.",allPresetsAdded:"All UK shops have been added.",addSection:"Add a section",sectionName:"Section name",icon:"Icon",removeSectionConfirm:r=>`Remove ${r}? Its items will move to \u201COther\u201D.`,otherLocked:"\u201COther\u201D is always kept.",addCard:"Add a card",editCard:"Edit card",cardName_:"Card name",cardNumber:"Card number",format:"Barcode format",onlyMe:"Only me",onlyMeHint:"Only you will see this card.",scan:"Scan",scanning:"Point the camera at the barcode\u2026",scanFailed:"Couldn\u2019t open the camera.",noCards:"No loyalty cards yet.",removeCardConfirm:r=>`Remove the ${r} card?`,sharedCard:"Shared",privateCard:"Only me",presetNoStatic:r=>`${r} codes change, so use the shop\u2019s app at the till.`,showCard:r=>`Show ${r}`,tapToClose:"Tap anywhere to close",barcodeError:"This number can\u2019t be drawn in that format.",formats:{ean13:"EAN-13",code128:"Code 128",qr:"QR code",ean8:"EAN-8",upca:"UPC-A",code39:"Code 39",aztec:"Aztec (number only)"},editorShop:"Shop tab to open on",editorCompact:"Compact rows",editorNoState:"Shops load once the Trolley integration is running."};var dt=G`
  :host {
    --tr-radius: 32px;
    --tr-fill: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    --tr-fill-strong: color-mix(in srgb, var(--primary-text-color, #212121) 11%, transparent);
    --tr-accent: var(--primary-color, #03a9f4);
    --tr-accent-fill: color-mix(in srgb, var(--tr-accent) 18%, transparent);
    --tr-danger: var(--error-color, #db4437);
    --tr-text: var(--primary-text-color, #212121);
    --tr-text-2: var(--secondary-text-color, #727272);
    --tr-bg: var(--card-background-color, var(--ha-card-background, #fff));
    --tr-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --mdc-icon-size: 22px;
    color: var(--tr-text);
    font-family: var(--paper-font-body1_-_font-family, inherit);
    -webkit-tap-highlight-color: transparent;
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--tr-accent);
    outline-offset: 2px;
  }
  .icon-btn {
    width: 44px;
    height: 44px;
    min-width: 44px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--tr-fill);
    transition: background 0.15s;
  }
  .icon-btn:hover {
    background: var(--tr-fill-strong);
  }
  .icon-btn.plain {
    background: none;
  }
  .icon-btn.plain:hover {
    background: var(--tr-fill);
  }
  .icon-btn[disabled] {
    opacity: 0.35;
    cursor: default;
  }
  .pill-btn {
    min-height: 44px;
    padding: 0 18px;
    border-radius: var(--tr-radius);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: var(--tr-fill);
    font-weight: 500;
    white-space: nowrap;
    transition: background 0.15s, filter 0.15s;
  }
  .pill-btn:hover {
    background: var(--tr-fill-strong);
  }
  .pill-btn.primary {
    background: var(--tr-accent);
    color: var(--text-primary-color, #fff);
  }
  .pill-btn.primary:hover {
    filter: brightness(1.08);
  }
  .pill-btn.danger {
    background: color-mix(in srgb, var(--tr-danger) 16%, transparent);
    color: var(--tr-danger);
  }
  .pill-btn.danger.solid {
    background: var(--tr-danger);
    color: #fff;
  }
  .pill-btn[disabled] {
    opacity: 0.45;
    cursor: default;
  }
  input,
  select {
    font: inherit;
    color: var(--tr-text);
  }
  .input,
  .select {
    width: 100%;
    min-height: 48px;
    padding: 0 18px;
    border-radius: 24px;
    border: 1px solid transparent;
    background: var(--tr-fill);
    outline: none;
    transition: border-color 0.15s, background 0.15s;
  }
  .input:focus-visible,
  .select:focus-visible {
    outline: none;
  }
  .input:focus,
  .select:focus {
    border-color: var(--tr-accent);
    background: var(--tr-fill-strong);
  }
  .select {
    appearance: none;
    -webkit-appearance: none;
    padding-right: 40px;
    background-image: linear-gradient(45deg, transparent 50%, var(--tr-text-2) 50%),
      linear-gradient(135deg, var(--tr-text-2) 50%, transparent 50%);
    background-position: calc(100% - 22px) 50%, calc(100% - 16px) 50%;
    background-size: 6px 6px, 6px 6px;
    background-repeat: no-repeat;
    background-color: var(--tr-fill);
  }
  option {
    background: var(--tr-bg);
    color: var(--tr-text);
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 14px;
  }
  .field > label,
  .label {
    font-size: 0.85em;
    color: var(--tr-text-2);
    padding-left: 18px;
  }
  .hint {
    font-size: 0.8em;
    color: var(--tr-text-2);
    padding: 0 18px;
  }
  .switch-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 48px;
    padding: 0 8px 0 18px;
    border-radius: 24px;
    background: var(--tr-fill);
    margin-bottom: 14px;
    cursor: pointer;
  }
  .switch {
    position: relative;
    width: 48px;
    height: 28px;
    border-radius: 14px;
    background: var(--tr-fill-strong);
    transition: background 0.2s;
    flex: none;
  }
  .switch::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: transform 0.2s;
  }
  .switch.on {
    background: var(--tr-accent);
  }
  .switch.on::after {
    transform: translateX(20px);
  }

  /* Bottom sheet */
  .scrim {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    animation: tr-fade 0.18s ease-out;
  }
  .sheet {
    width: 100%;
    max-width: 560px;
    max-height: 92vh;
    max-height: 92dvh;
    display: flex;
    flex-direction: column;
    background: var(--tr-bg);
    color: var(--tr-text);
    border-radius: 28px 28px 0 0;
    box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.25);
    animation: tr-slide 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
    padding-bottom: env(safe-area-inset-bottom, 0);
  }
  @media (min-width: 600px) {
    .scrim {
      align-items: center;
    }
    .sheet {
      border-radius: 28px;
      max-height: 86vh;
    }
  }
  .sheet-handle {
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: var(--tr-fill-strong);
    margin: 8px auto 0;
    flex: none;
  }
  .sheet-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px 8px 22px;
    flex: none;
  }
  .sheet-head h2 {
    flex: 1;
    margin: 0;
    font-size: 1.2em;
    font-weight: 600;
  }
  .sheet-body {
    overflow-y: auto;
    padding: 6px 16px 16px;
    overscroll-behavior: contain;
  }
  .sheet-foot {
    display: flex;
    gap: 8px;
    padding: 8px 16px 16px;
    flex: none;
  }
  .sheet-foot .spacer {
    flex: 1;
  }

  /* Centred confirm */
  .confirm-scrim {
    position: fixed;
    inset: 0;
    z-index: 1100;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    animation: tr-fade 0.15s ease-out;
  }
  .confirm {
    background: var(--tr-bg);
    border-radius: 28px;
    padding: 22px 18px 14px;
    max-width: 360px;
    width: 100%;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }
  .confirm p {
    margin: 0 6px 18px;
    line-height: 1.4;
  }
  .confirm .actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .segmented {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: var(--tr-radius);
    background: var(--tr-fill);
    margin: 0 16px 8px;
    flex: none;
  }
  .segmented button {
    flex: 1;
    min-height: 40px;
    border-radius: var(--tr-radius);
    font-weight: 500;
    color: var(--tr-text-2);
    transition: background 0.15s, color 0.15s;
  }
  .segmented button[aria-selected="true"] {
    background: var(--tr-bg);
    color: var(--tr-text);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  }

  @keyframes tr-fade {
    from {
      opacity: 0;
    }
  }
  @keyframes tr-slide {
    from {
      transform: translateY(40px);
      opacity: 0.4;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
    }
  }
`;function qn(r){if(!r)return"";let t=r.trim().split(/\s+/).filter(Boolean);return t.length?(t.length===1?t[0].slice(0,2):t[0][0]+t[t.length-1][0]).toUpperCase():""}function Un(r){let t=0;for(let e=0;e<r.length;e++)t=(t*31+r.charCodeAt(e))%360;return t}var Di=/^#[0-9a-f]{6}$/i;function Bi(r){return typeof r=="string"&&Di.test(r)?r:void 0}function Ft(r){return r.map(t=>({...t,color:Bi(t.color)}))}function me(r){let t=/^#?([0-9a-f]{6})$/i.exec(r??"");if(!t)return"#fff";let e=parseInt(t[1],16),n=[e>>16&255,e>>8&255,e&255].map(o=>{let a=o/255;return a<=.03928?a/12.92:((a+.055)/1.055)**2.4});return .2126*n[0]+.7152*n[1]+.0722*n[2]>.45?"#000":"#fff"}function Vt(r,t){let e=new Map(r.sections.map(s=>[s.id,s]));if(!t)return r.sections.slice();let n=[],i=new Set;for(let s of t.section_order??[]){let c=e.get(s);c&&!i.has(s)&&(n.push(c),i.add(s))}let o=r.sections.filter(s=>!i.has(s.id)),a=n.findIndex(s=>s.id==="other");return a>=0?n.splice(a,0,...o.filter(s=>s.id!=="other")):n.push(...o),n}function jn(r,t){return t==="all"?r:r.filter(e=>e.shop_id===t||e.shop_id==null)}function zn(r,t,e){let n=Vt(r,e),i=new Set(n.map(s=>s.id)),o=new Map;for(let s of t){let c=i.has(s.section_id)?s.section_id:"other",l=o.get(c);l||o.set(c,l=[]),l.push(s)}let a=[];for(let s of n){let c=o.get(s.id);c?.length&&a.push({section:s,items:c})}return!i.has("other")&&o.get("other")?.length&&a.push({section:{id:"other",name:"Other",icon:"mdi:dots-horizontal"},items:o.get("other")}),a}function Xt(r){return r&&typeof r=="object"&&"message"in r?String(r.message):String(r)}function Gn(r){return[r.quantity,r.note].filter(t=>t&&t.trim()).join(" \xB7 ")}function ft(r,t,e){r.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}var Kt=class extends H{static{this.properties={_config:{state:!0},_shops:{state:!0}}}set hass(t){this._hass=t,t?.connection&&t.connection!==this._conn&&this.isConnected&&this._subscribe()}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),this._hass?.connection&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback();let t=this._unsub;this._unsub=void 0,this._conn=void 0,t?.then(e=>e?.()).catch(()=>{})}_subscribe(){let t=this._hass.connection;this._unsub&&t===this._conn||(this._unsub?.then(e=>e?.()).catch(()=>{}),this._conn=t,this._unsub=t.subscribeMessage(e=>this._shops=e?.state?.shops??[],{type:"trolley/subscribe"}).catch(()=>{}))}_update(t){this._config&&(this._config={...this._config,...t},ft(this,"config-changed",{config:this._config}))}render(){let t=this._config??{type:"custom:trolley-card"},e=t.shop??"all";return x`
      <div class="field">
        <label for="shop">${f.editorShop}</label>
        <select id="shop" class="select" @change=${n=>this._update({shop:n.target.value})}>
          <option value="all" ?selected=${e==="all"}>${f.all}</option>
          ${(this._shops??[]).map(n=>x`<option value=${n.id} ?selected=${n.id===e}>${n.name}</option>`)}
          ${e!=="all"&&this._shops&&!this._shops.some(n=>n.id===e)?x`<option value=${e} selected>${e}</option>`:""}
        </select>
        ${this._shops?"":x`<div class="hint">${f.editorNoState}</div>`}
      </div>
      <div class="switch-row" role="switch" tabindex="0" aria-checked=${t.compact?"true":"false"}
        @click=${()=>this._update({compact:!t.compact})}
        @keydown=${n=>(n.key===" "||n.key==="Enter")&&(n.preventDefault(),this._update({compact:!t.compact}))}>
        <span>${f.editorCompact}</span>
        <span class="switch ${t.compact?"on":""}"></span>
      </div>
    `}static{this.styles=[dt,G`
      :host {
        display: block;
      }
    `]}};var Wt={ean_13:"ean13",code_128:"code128",qr_code:"qr",upc_a:"upca",ean_8:"ean8",code_39:"code39",aztec:"aztec"};function Fn(){return typeof window<"u"&&"BarcodeDetector"in window&&!!navigator.mediaDevices?.getUserMedia}function Vn(r){let t=!1,e,n,i=()=>{t=!0,n&&window.clearTimeout(n),e?.getTracks().forEach(a=>a.stop()),r.srcObject=null};return{result:(async()=>{let a=window.BarcodeDetector,s=Object.keys(Wt);try{let l=a.getSupportedFormats;l&&(s=(await l()).filter(g=>g in Wt))}catch{}let c=new a({formats:s});if(e=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:!1}),t)throw i(),new Error("cancelled");return r.srcObject=e,r.setAttribute("playsinline",""),r.muted=!0,await r.play(),await new Promise((l,g)=>{let u=async()=>{if(t){g(new Error("cancelled"));return}try{let y=(await c.detect(r)).find(S=>S.format in Wt&&S.rawValue);if(y){i(),l({number:y.rawValue,format:Wt[y.format]});return}}catch{}n=window.setTimeout(u,200)};u()})})(),stop:i}}var Xn=["ean13","code128","qr","ean8","upca","code39","aztec"];var Kn="#607d8b",Qt=class extends H{constructor(){super();this._presetsRequested=!1;this._tab="shops",this._customName="",this._newSection="",this._scanning=!1}static{this.properties={hass:{attribute:!1},state:{attribute:!1},_tab:{state:!0},_presets:{state:!0},_expanded:{state:!0},_customName:{state:!0},_newSection:{state:!0},_draft:{state:!0},_confirm:{state:!0},_scanning:{state:!0},_scanError:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),this._stopScan?.()}willUpdate(e){e.has("hass")&&this.hass&&!this._presetsRequested&&(this._presetsRequested=!0,this.hass.callWS({type:"trolley/presets"}).then(n=>this._presets={...n,shops:Ft(n.shops)}).catch(n=>ft(this,"error",n)))}async _ws(e){try{return await this.hass.callWS(e)}catch(n){ft(this,"error",n);return}}_close(){this._stopScan?.(),ft(this,"close")}_ask(e,n,i){this._confirm={text:e,action:n,run:i}}_moveShop(e,n){let i=this.state.shops.map(a=>a.id),o=e+n;o<0||o>=i.length||([i[e],i[o]]=[i[o],i[e]],this._ws({type:"trolley/shop/reorder",shop_ids:i}))}_moveSection(e,n,i){let o=Vt(this.state,e).map(s=>s.id),a=n+i;a<0||a>=o.length||([o[n],o[a]]=[o[a],o[n]],this._ws({type:"trolley/shop/update",shop_id:e.id,section_order:o}))}async _addCustomShop(){let e=this._customName.trim();e&&(this._customName="",await this._ws({type:"trolley/shop/add",name:e,icon:"mdi:store",color:Kn}))}_renderShops(){let e=this.state.shops,n=new Set(e.map(o=>o.preset_id).filter(Boolean)),i=(this._presets?.shops??[]).filter(o=>!n.has(o.id));return x`
      ${e.length===0?x`<p class="muted">${f.noShops}</p>`:E}
      <div class="list">
        ${e.map((o,a)=>this._renderShop(o,a,e.length))}
      </div>
      <h3 class="sub-head">${f.addShop}</h3>
      <div class="label">${f.addFromPresets}</div>
      <div class="chips">
        ${this._presets&&i.length===0?x`<span class="muted small">${f.allPresetsAdded}</span>`:E}
        ${i.map(o=>x`<button class="chip" style="--dot:${o.color}" @click=${()=>this._ws({type:"trolley/shop/add",preset_id:o.id})}>
            <span class="dot"></span>${o.name}<ha-icon icon="mdi:plus"></ha-icon>
          </button>`)}
      </div>
      <div class="label">${f.addCustomShop}</div>
      <form class="inline-add" @submit=${o=>(o.preventDefault(),this._addCustomShop())}>
        <input class="input" placeholder=${f.customShopName} aria-label=${f.customShopName} .value=${this._customName}
          @input=${o=>this._customName=o.target.value} />
        <button class="icon-btn primary" type="submit" aria-label=${f.addCustomShop} ?disabled=${!this._customName.trim()}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </form>
    `}_renderShop(e,n,i){let o=this._expanded===e.id;return x`<div class="card-row ${o?"open":""}">
      <div class="row-line">
        <label class="swatch" style="background:${e.color}" title=${f.colour}>
          <input type="color" aria-label="${f.colour}: ${e.name}" .value=${e.color||Kn}
            @change=${a=>this._ws({type:"trolley/shop/update",shop_id:e.id,color:a.target.value})} />
        </label>
        <input class="input flat" aria-label=${f.name} .value=${e.name}
          @change=${a=>{let s=a.target.value.trim();s&&s!==e.name&&this._ws({type:"trolley/shop/update",shop_id:e.id,name:s})}} />
        <button class="icon-btn plain" aria-label=${f.moveUp} ?disabled=${n===0} @click=${()=>this._moveShop(n,-1)}>
          <ha-icon icon="mdi:chevron-up"></ha-icon>
        </button>
        <button class="icon-btn plain" aria-label=${f.moveDown} ?disabled=${n===i-1} @click=${()=>this._moveShop(n,1)}>
          <ha-icon icon="mdi:chevron-down"></ha-icon>
        </button>
      </div>
      <div class="row-actions">
        <button class="pill-btn small" aria-expanded=${o?"true":"false"} @click=${()=>this._expanded=o?void 0:e.id}>
          <ha-icon icon="mdi:sort"></ha-icon>${f.sectionOrder}
        </button>
        <button class="pill-btn small danger" @click=${()=>this._ask(f.removeShopConfirm(e.name),f.remove,()=>this._ws({type:"trolley/shop/remove",shop_id:e.id}))}>
          <ha-icon icon="mdi:trash-can-outline"></ha-icon>${f.remove}
        </button>
      </div>
      ${o?this._renderSectionOrder(e):E}
    </div>`}_renderSectionOrder(e){let n=Vt(this.state,e);return x`<div class="order">
      <div class="hint">${f.sectionOrderHint}</div>
      <ol>
        ${n.map((i,o)=>x`<li>
            <ha-icon icon=${i.icon||"mdi:tag-outline"}></ha-icon>
            <span class="grow">${i.name}</span>
            <button class="icon-btn plain" aria-label="${f.moveUp}: ${i.name}" ?disabled=${o===0} @click=${()=>this._moveSection(e,o,-1)}>
              <ha-icon icon="mdi:chevron-up"></ha-icon>
            </button>
            <button class="icon-btn plain" aria-label="${f.moveDown}: ${i.name}" ?disabled=${o===n.length-1}
              @click=${()=>this._moveSection(e,o,1)}>
              <ha-icon icon="mdi:chevron-down"></ha-icon>
            </button>
          </li>`)}
      </ol>
    </div>`}async _addSection(){let e=this._newSection.trim();e&&(this._newSection="",await this._ws({type:"trolley/section/add",name:e}))}_renderSections(){return x`
      <div class="list">
        ${this.state.sections.map(e=>x`<div class="section-line">
            <ha-icon icon=${e.icon||"mdi:tag-outline"}></ha-icon>
            <input class="input flat" aria-label=${f.sectionName} .value=${e.name}
              @change=${n=>{let i=n.target.value.trim();i&&i!==e.name&&this._ws({type:"trolley/section/update",section_id:e.id,name:i})}} />
            ${e.id==="other"?x`<span class="icon-btn plain locked" title=${f.otherLocked}><ha-icon icon="mdi:lock-outline"></ha-icon></span>`:x`<button class="icon-btn plain danger-icon" aria-label="${f.remove}: ${e.name}" @click=${()=>this._ask(f.removeSectionConfirm(e.name),f.remove,()=>this._ws({type:"trolley/section/remove",section_id:e.id}))}>
                  <ha-icon icon="mdi:trash-can-outline"></ha-icon>
                </button>`}
          </div>`)}
      </div>
      <h3 class="sub-head">${f.addSection}</h3>
      <form class="inline-add" @submit=${e=>(e.preventDefault(),this._addSection())}>
        <input class="input" placeholder=${f.sectionName} aria-label=${f.sectionName} .value=${this._newSection}
          @input=${e=>this._newSection=e.target.value} />
        <button class="icon-btn primary" type="submit" aria-label=${f.addSection} ?disabled=${!this._newSection.trim()}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </form>
    `}_presetFor(e){let n=this.state.shops.find(o=>o.id===e),i=n?.preset_id??n?.id;return this._presets?.shops.find(o=>o.id===i)}_newCard(){this._draft={name:"",number:"",format:"ean13",shop_id:null,owner_only:!1}}_editCard(e){this._draft={id:e.id,name:e.name,number:e.number,format:e.format,shop_id:e.shop_id,owner_only:e.owner!=null}}_setDraft(e){if(!this._draft)return;let n={...this._draft,...e};if("shop_id"in e&&!this._draft.id){let i=this._presetFor(n.shop_id)?.loyalty;i&&(n.name.trim()||(n.name=i.name),n.format=i.format)}this._draft=n}async _saveCard(){let e=this._draft;if(!e||!e.name.trim()||!e.number.trim())return;let n={name:e.name.trim(),number:e.number.trim(),format:e.format,shop_id:e.shop_id,owner_only:e.owner_only};(e.id?await this._ws({type:"trolley/loyalty/update",card_id:e.id,...n}):await this._ws({type:"trolley/loyalty/add",...n}))!==void 0&&(this._draft=void 0)}async _scan(){await this.updateComplete,this._scanning=!0,this._scanError=void 0,await this.updateComplete;let e=this.renderRoot.querySelector("video.scan");if(!e)return;let{result:n,stop:i}=Vn(e);this._stopScan=i;try{let{number:o,format:a}=await n;this._setDraft({number:o,format:a})}catch(o){Xt(o)!=="cancelled"&&(this._scanError=f.scanFailed)}finally{this._stopScan=void 0,this._scanning=!1}}_renderCards(){if(this._draft)return this._renderCardForm(this._draft);let e=n=>this.state.shops.find(i=>i.id===n)?.name??f.anyShop;return x`
      ${this.state.loyalty_cards.length===0?x`<p class="muted">${f.noCards}</p>`:E}
      <div class="list">
        ${this.state.loyalty_cards.map(n=>x`<button class="loyalty-line" @click=${()=>this._editCard(n)}>
            <ha-icon icon="mdi:card-account-details-outline"></ha-icon>
            <span class="grow">
              <span class="title">${n.name}</span>
              <span class="meta">${e(n.shop_id)} · ${f.formats[n.format]??n.format}</span>
            </span>
            <span class="badge">${n.owner?f.privateCard:f.sharedCard}</span>
            <ha-icon icon="mdi:chevron-right"></ha-icon>
          </button>`)}
      </div>
      <button class="pill-btn primary wide" @click=${this._newCard}><ha-icon icon="mdi:plus"></ha-icon>${f.addCard}</button>
    `}_renderCardForm(e){let n=this._presetFor(e.shop_id)?.loyalty,i=e.id?this.state.loyalty_cards.find(o=>o.id===e.id):void 0;return x`<form @submit=${o=>(o.preventDefault(),this._saveCard())}>
      <h3 class="sub-head">${e.id?f.editCard:f.addCard}</h3>
      <div class="field">
        <label for="c-shop">${f.shop}</label>
        <select id="c-shop" class="select" @change=${o=>this._setDraft({shop_id:o.target.value||null})}>
          <option value="" ?selected=${!e.shop_id}>${f.anyShop}</option>
          ${this.state.shops.map(o=>x`<option value=${o.id} ?selected=${o.id===e.shop_id}>${o.name}</option>`)}
        </select>
        ${n&&!n.static?x`<div class="hint warn">${f.presetNoStatic(n.name)}</div>`:E}
        ${n?.note?x`<div class="hint">${n.note}</div>`:E}
      </div>
      <div class="field">
        <label for="c-name">${f.cardName_}</label>
        <input id="c-name" class="input" .value=${e.name} @input=${o=>this._setDraft({name:o.target.value})} />
      </div>
      <div class="field">
        <label for="c-number">${f.cardNumber}</label>
        <div class="inline-add">
          <input id="c-number" class="input mono" inputmode="text" autocomplete="off" .value=${e.number}
            @input=${o=>this._setDraft({number:o.target.value})} />
          ${Fn()?x`<button type="button" class="pill-btn" @click=${this._scanning?()=>this._stopScan?.():this._scan}>
                <ha-icon icon=${this._scanning?"mdi:close":"mdi:barcode-scan"}></ha-icon>${this._scanning?f.cancel:f.scan}
              </button>`:E}
        </div>
        ${this._scanning?x`<video class="scan" muted playsinline></video>
              <div class="hint">${f.scanning}</div>`:E}
        ${this._scanError?x`<div class="hint warn">${this._scanError}</div>`:E}
      </div>
      <div class="field">
        <label for="c-format">${f.format}</label>
        <select id="c-format" class="select" @change=${o=>this._setDraft({format:o.target.value})}>
          ${Xn.map(o=>x`<option value=${o} ?selected=${o===e.format}>${f.formats[o]}</option>`)}
        </select>
      </div>
      <div class="switch-row" role="switch" tabindex="0" aria-checked=${e.owner_only?"true":"false"}
        @click=${()=>this._setDraft({owner_only:!e.owner_only})}
        @keydown=${o=>(o.key===" "||o.key==="Enter")&&(o.preventDefault(),this._setDraft({owner_only:!e.owner_only}))}>
        <span>${f.onlyMe}<br /><span class="hint flush">${f.onlyMeHint}</span></span>
        <span class="switch ${e.owner_only?"on":""}"></span>
      </div>
      <div class="form-foot">
        ${i?x`<button type="button" class="pill-btn danger" @click=${()=>this._ask(f.removeCardConfirm(i.name),f.remove,async()=>{await this._ws({type:"trolley/loyalty/remove",card_id:i.id}),this._draft=void 0})}>
              <ha-icon icon="mdi:trash-can-outline"></ha-icon>${f.delete}
            </button>`:E}
        <span class="spacer"></span>
        <button type="button" class="pill-btn" @click=${()=>{this._stopScan?.(),this._draft=void 0}}>${f.cancel}</button>
        <button type="submit" class="pill-btn primary" ?disabled=${!e.name.trim()||!e.number.trim()}>${f.save}</button>
      </div>
    </form>`}render(){let e=[["shops",f.tabShops],["sections",f.tabSections],["cards",f.tabCards]];return x`<div class="scrim" @click=${n=>n.target===n.currentTarget&&this._close()}>
        <div class="sheet tall" role="dialog" aria-modal="true" aria-label=${f.settings}>
          <div class="sheet-handle"></div>
          <div class="sheet-head">
            <h2>${f.settings}</h2>
            <button class="icon-btn plain" aria-label=${f.close} @click=${this._close}><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="segmented" role="tablist">
            ${e.map(([n,i])=>x`<button role="tab" aria-selected=${this._tab===n?"true":"false"} @click=${()=>{this._stopScan?.(),this._tab=n}}>${i}</button>`)}
          </div>
          <div class="sheet-body">
            ${this._tab==="shops"?this._renderShops():this._tab==="sections"?this._renderSections():this._renderCards()}
          </div>
        </div>
      </div>
      ${this._confirm?x`<div class="confirm-scrim" @click=${n=>n.target===n.currentTarget&&(this._confirm=void 0)}>
            <div class="confirm" role="alertdialog" aria-modal="true">
              <p>${this._confirm.text}</p>
              <div class="actions">
                <button class="pill-btn" @click=${()=>this._confirm=void 0}>${f.cancel}</button>
                <button class="pill-btn danger solid" @click=${()=>{let n=this._confirm;this._confirm=void 0,n.run()}}>${this._confirm.action}</button>
              </div>
            </div>
          </div>`:E}`}static{this.styles=[dt,G`
      .sheet.tall {
        height: 86vh;
        height: 86dvh;
      }
      .sheet-body {
        flex: 1;
      }
      .muted {
        color: var(--tr-text-2);
        margin: 8px 6px 12px;
      }
      .muted.small {
        font-size: 0.9em;
        margin: 0;
      }
      .list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
      }
      .sub-head {
        font-size: 1em;
        font-weight: 600;
        margin: 18px 6px 10px;
      }
      .label {
        margin: 6px 0;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .chip {
        min-height: 40px;
        padding: 0 8px 0 14px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.92em;
        --mdc-icon-size: 18px;
      }
      .chip:hover {
        background: var(--tr-fill-strong);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--dot);
      }
      .inline-add {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .inline-add .input {
        flex: 1;
        min-width: 0;
      }
      .icon-btn.primary {
        background: var(--tr-accent);
        color: var(--text-primary-color, #fff);
      }
      .card-row {
        border-radius: 24px;
        background: var(--tr-fill);
        padding: 6px;
      }
      .row-line,
      .section-line {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .section-line {
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        padding: 2px 4px 2px 14px;
        gap: 8px;
      }
      .section-line > ha-icon {
        color: var(--tr-text-2);
      }
      .input.flat {
        flex: 1;
        min-width: 0;
        background: transparent;
        min-height: 44px;
        padding: 0 10px;
      }
      .input.flat:focus {
        background: var(--tr-fill);
      }
      .swatch {
        position: relative;
        width: 36px;
        height: 36px;
        margin: 4px;
        border-radius: 50%;
        flex: none;
        cursor: pointer;
        box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.35);
      }
      .swatch input {
        position: absolute;
        inset: 0;
        opacity: 0;
        width: 100%;
        height: 100%;
        cursor: pointer;
        border: none;
        padding: 0;
      }
      .row-actions {
        display: flex;
        gap: 6px;
        padding: 4px 4px 2px 48px;
        flex-wrap: wrap;
      }
      .pill-btn.small {
        min-height: 40px;
        font-size: 0.88em;
        padding: 0 14px;
        --mdc-icon-size: 18px;
      }
      .order {
        margin: 8px 4px 4px;
      }
      .order .hint {
        padding: 0 6px 6px;
      }
      .order ol {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .order li {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 4px 0 14px;
        border-radius: var(--tr-radius);
        background: var(--tr-bg);
        --mdc-icon-size: 20px;
      }
      .order li > ha-icon {
        color: var(--tr-text-2);
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      .locked {
        color: var(--tr-text-2);
        cursor: default;
      }
      .danger-icon {
        color: var(--tr-danger);
      }
      .loyalty-line {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 60px;
        padding: 6px 12px 6px 18px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        text-align: left;
        width: 100%;
      }
      .loyalty-line:hover {
        background: var(--tr-fill-strong);
      }
      .loyalty-line .grow {
        display: flex;
        flex-direction: column;
      }
      .loyalty-line .title {
        font-weight: 500;
      }
      .loyalty-line .meta {
        font-size: 0.85em;
        color: var(--tr-text-2);
      }
      .badge {
        font-size: 0.75em;
        padding: 4px 10px;
        border-radius: 12px;
        background: var(--tr-accent-fill);
        white-space: nowrap;
      }
      .wide {
        width: 100%;
      }
      .mono {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        letter-spacing: 0.04em;
      }
      video.scan {
        width: 100%;
        max-height: 260px;
        border-radius: 20px;
        background: #000;
        object-fit: cover;
        margin-top: 8px;
      }
      .hint.warn {
        color: var(--warning-color, #e65100);
      }
      .hint.flush {
        padding: 0;
      }
      .form-foot {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .form-foot .spacer {
        flex: 1;
      }
    `]}};var Wn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Qn=r=>(...t)=>({_$litDirective$:r,values:t}),Yt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,n){this._$Ct=t,this._$AM=e,this._$Ci=n}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:Ii}=Nn,Yn=r=>r;var Jn=()=>document.createComment(""),ht=(r,t,e)=>{let n=r._$AA.parentNode,i=t===void 0?r._$AB:t._$AA;if(e===void 0){let o=n.insertBefore(Jn(),i),a=n.insertBefore(Jn(),i);e=new Ii(o,a,r,r.options)}else{let o=e._$AB.nextSibling,a=e._$AM,s=a!==r;if(s){let c;e._$AQ?.(r),e._$AM=r,e._$AP!==void 0&&(c=r._$AU)!==a._$AU&&e._$AP(c)}if(o!==i||s){let c=e._$AA;for(;c!==o;){let l=Yn(c).nextSibling;Yn(n).insertBefore(c,i),c=l}}}return e},W=(r,t,e=r)=>(r._$AI(t,e),r),Ni={},Zn=(r,t=Ni)=>r._$AH=t,tr=r=>r._$AH,Jt=r=>{r._$AR(),r._$AA.remove()};var er=(r,t,e)=>{let n=new Map;for(let i=t;i<=e;i++)n.set(r[i],i);return n},ve=Qn(class extends Yt{constructor(r){if(super(r),r.type!==Wn.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,t,e){let n;e===void 0?e=t:t!==void 0&&(n=t);let i=[],o=[],a=0;for(let s of r)i[a]=n?n(s,a):a,o[a]=e(s,a),a++;return{values:o,keys:i}}render(r,t,e){return this.dt(r,t,e).values}update(r,[t,e,n]){let i=tr(r),{values:o,keys:a}=this.dt(t,e,n);if(!Array.isArray(i))return this.ut=a,o;let s=this.ut??=[],c=[],l,g,u=0,p=i.length-1,y=0,S=o.length-1;for(;u<=p&&y<=S;)if(i[u]===null)u++;else if(i[p]===null)p--;else if(s[u]===a[y])c[y]=W(i[u],o[y]),u++,y++;else if(s[p]===a[S])c[S]=W(i[p],o[S]),p--,S--;else if(s[u]===a[S])c[S]=W(i[u],o[S]),ht(r,c[S+1],i[u]),u++,S--;else if(s[p]===a[y])c[y]=W(i[p],o[y]),ht(r,i[u],i[p]),p--,y++;else if(l===void 0&&(l=er(a,y,S),g=er(s,u,p)),l.has(s[u]))if(l.has(s[p])){let O=g.get(a[y]),M=O!==void 0?i[O]:null;if(M===null){let N=ht(r,i[u]);W(N,o[y]),c[y]=N}else c[y]=W(M,o[y]),ht(r,i[u],M),i[O]=null;y++}else Jt(i[p]),p--;else Jt(i[u]),u++;for(;y<=S;){let O=ht(r,c[S+1]);W(O,o[y]),c[y++]=O}for(;u<=p;){let O=i[u++];O!==null&&Jt(O)}return this.ut=a,Zn(r,c),X}});var ui=Ei(oi(),1);var bt=function(r,t){let i=r,o=Lt[t],a=null,s=0,c=null,l=[],g={},u=function(h,v){s=i*4+17,a=(function(d){let m=new Array(d);for(let _=0;_<d;_+=1){m[_]=new Array(d);for(let b=0;b<d;b+=1)m[_][b]=null}return m})(s),p(0,0),p(s-7,0),p(0,s-7),O(),S(),N(h,v),i>=7&&M(h),c==null&&(c=gi(i,o,l)),U(c,v)},p=function(h,v){for(let d=-1;d<=7;d+=1)if(!(h+d<=-1||s<=h+d))for(let m=-1;m<=7;m+=1)v+m<=-1||s<=v+m||(0<=d&&d<=6&&(m==0||m==6)||0<=m&&m<=6&&(d==0||d==6)||2<=d&&d<=4&&2<=m&&m<=4?a[h+d][v+m]=!0:a[h+d][v+m]=!1)},y=function(){let h=0,v=0;for(let d=0;d<8;d+=1){u(!0,d);let m=et.getLostPoint(g);(d==0||h>m)&&(h=m,v=d)}return v},S=function(){for(let h=8;h<s-8;h+=1)a[h][6]==null&&(a[h][6]=h%2==0);for(let h=8;h<s-8;h+=1)a[6][h]==null&&(a[6][h]=h%2==0)},O=function(){let h=et.getPatternPosition(i);for(let v=0;v<h.length;v+=1)for(let d=0;d<h.length;d+=1){let m=h[v],_=h[d];if(a[m][_]==null)for(let b=-2;b<=2;b+=1)for(let w=-2;w<=2;w+=1)b==-2||b==2||w==-2||w==2||b==0&&w==0?a[m+b][_+w]=!0:a[m+b][_+w]=!1}},M=function(h){let v=et.getBCHTypeNumber(i);for(let d=0;d<18;d+=1){let m=!h&&(v>>d&1)==1;a[Math.floor(d/3)][d%3+s-8-3]=m}for(let d=0;d<18;d+=1){let m=!h&&(v>>d&1)==1;a[d%3+s-8-3][Math.floor(d/3)]=m}},N=function(h,v){let d=o<<3|v,m=et.getBCHTypeInfo(d);for(let _=0;_<15;_+=1){let b=!h&&(m>>_&1)==1;_<6?a[_][8]=b:_<8?a[_+1][8]=b:a[s-15+_][8]=b}for(let _=0;_<15;_+=1){let b=!h&&(m>>_&1)==1;_<8?a[8][s-_-1]=b:_<9?a[8][15-_-1+1]=b:a[8][15-_-1]=b}a[s-8][8]=!h},U=function(h,v){let d=-1,m=s-1,_=7,b=0,w=et.getMaskFunction(v);for(let C=s-1;C>0;C-=2)for(C==6&&(C-=1);;){for(let T=0;T<2;T+=1)if(a[m][C-T]==null){let R=!1;b<h.length&&(R=(h[b]>>>_&1)==1),w(m,C-T)&&(R=!R),a[m][C-T]=R,_-=1,_==-1&&(b+=1,_=7)}if(m+=d,m<0||s<=m){m-=d,d=-d;break}}},pi=function(h,v){let d=0,m=0,_=0,b=new Array(v.length),w=new Array(v.length);for(let $=0;$<v.length;$+=1){let k=v[$].dataCount,B=v[$].totalCount-k;m=Math.max(m,k),_=Math.max(_,B),b[$]=new Array(k);for(let z=0;z<b[$].length;z+=1)b[$][z]=255&h.getBuffer()[z+d];d+=k;let ae=et.getErrorCorrectPolynomial(B),vn=Dt(b[$],ae.getLength()-1).mod(ae);w[$]=new Array(ae.getLength()-1);for(let z=0;z<w[$].length;z+=1){let yn=z+vn.getLength()-w[$].length;w[$][z]=yn>=0?vn.getAt(yn):0}}let C=0;for(let $=0;$<v.length;$+=1)C+=v[$].totalCount;let T=new Array(C),R=0;for(let $=0;$<m;$+=1)for(let k=0;k<v.length;k+=1)$<b[k].length&&(T[R]=b[k][$],R+=1);for(let $=0;$<_;$+=1)for(let k=0;k<v.length;k+=1)$<w[k].length&&(T[R]=w[k][$],R+=1);return T},gi=function(h,v,d){let m=ai.getRSBlocks(h,v),_=si();for(let w=0;w<d.length;w+=1){let C=d[w];_.put(C.getMode(),4),_.put(C.getLength(),et.getLengthInBits(C.getMode(),h)),C.write(_)}let b=0;for(let w=0;w<m.length;w+=1)b+=m[w].dataCount;if(_.getLengthInBits()>b*8)throw"code length overflow. ("+_.getLengthInBits()+">"+b*8+")";for(_.getLengthInBits()+4<=b*8&&_.put(0,4);_.getLengthInBits()%8!=0;)_.putBit(!1);for(;!(_.getLengthInBits()>=b*8||(_.put(236,8),_.getLengthInBits()>=b*8));)_.put(17,8);return pi(_,m)};g.addData=function(h,v){v=v||"Byte";let d=null;switch(v){case"Numeric":d=kc(h);break;case"Alphanumeric":d=Rc(h);break;case"Byte":d=Pc(h);break;case"Kanji":d=Mc(h);break;default:throw"mode:"+v}l.push(d),c=null},g.isDark=function(h,v){if(h<0||s<=h||v<0||s<=v)throw h+","+v;return a[h][v]},g.getModuleCount=function(){return s},g.make=function(){if(i<1){let h=1;for(;h<40;h++){let v=ai.getRSBlocks(h,o),d=si();for(let _=0;_<l.length;_++){let b=l[_];d.put(b.getMode(),4),d.put(b.getLength(),et.getLengthInBits(b.getMode(),h)),b.write(d)}let m=0;for(let _=0;_<v.length;_++)m+=v[_].dataCount;if(d.getLengthInBits()<=m*8)break}i=h}u(!1,y())},g.createTableTag=function(h,v){h=h||2,v=typeof v>"u"?h*4:v;let d="";d+='<table style="',d+=" border-width: 0px; border-style: none;",d+=" border-collapse: collapse;",d+=" padding: 0px; margin: "+v+"px;",d+='">',d+="<tbody>";for(let m=0;m<g.getModuleCount();m+=1){d+="<tr>";for(let _=0;_<g.getModuleCount();_+=1)d+='<td style="',d+=" border-width: 0px; border-style: none;",d+=" border-collapse: collapse;",d+=" padding: 0px; margin: 0px;",d+=" width: "+h+"px;",d+=" height: "+h+"px;",d+=" background-color: ",d+=g.isDark(m,_)?"#000000":"#ffffff",d+=";",d+='"/>';d+="</tr>"}return d+="</tbody>",d+="</table>",d},g.createSvgTag=function(h,v,d,m){let _={};typeof arguments[0]=="object"&&(_=arguments[0],h=_.cellSize,v=_.margin,d=_.alt,m=_.title),h=h||2,v=typeof v>"u"?h*4:v,d=typeof d=="string"?{text:d}:d||{},d.text=d.text||null,d.id=d.text?d.id||"qrcode-description":null,m=typeof m=="string"?{text:m}:m||{},m.text=m.text||null,m.id=m.text?m.id||"qrcode-title":null;let b=g.getModuleCount()*h+v*2,w,C,T,R,$="",k;for(k="l"+h+",0 0,"+h+" -"+h+",0 0,-"+h+"z ",$+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',$+=_.scalable?"":' width="'+b+'px" height="'+b+'px"',$+=' viewBox="0 0 '+b+" "+b+'" ',$+=' preserveAspectRatio="xMinYMin meet"',$+=m.text||d.text?' role="img" aria-labelledby="'+lt([m.id,d.id].join(" ").trim())+'"':"",$+=">",$+=m.text?'<title id="'+lt(m.id)+'">'+lt(m.text)+"</title>":"",$+=d.text?'<description id="'+lt(d.id)+'">'+lt(d.text)+"</description>":"",$+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',$+='<path d="',T=0;T<g.getModuleCount();T+=1)for(R=T*h+v,w=0;w<g.getModuleCount();w+=1)g.isDark(T,w)&&(C=w*h+v,$+="M"+C+","+R+k);return $+='" stroke="transparent" fill="black"/>',$+="</svg>",$},g.createDataURL=function(h,v){h=h||2,v=typeof v>"u"?h*4:v;let d=g.getModuleCount()*h+v*2,m=v,_=d-v;return Ic(d,d,function(b,w){if(m<=b&&b<_&&m<=w&&w<_){let C=Math.floor((b-m)/h),T=Math.floor((w-m)/h);return g.isDark(T,C)?0:1}else return 1})},g.createImgTag=function(h,v,d){h=h||2,v=typeof v>"u"?h*4:v;let m=g.getModuleCount()*h+v*2,_="";return _+="<img",_+=' src="',_+=g.createDataURL(h,v),_+='"',_+=' width="',_+=m,_+='"',_+=' height="',_+=m,_+='"',d&&(_+=' alt="',_+=lt(d),_+='"'),_+="/>",_};let lt=function(h){let v="";for(let d=0;d<h.length;d+=1){let m=h.charAt(d);switch(m){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=m;break}}return v},_i=function(h){h=typeof h>"u"?2:h;let d=g.getModuleCount()*1+h*2,m=h,_=d-h,b,w,C,T,R,$={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},k={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},B="";for(b=0;b<d;b+=2){for(C=Math.floor((b-m)/1),T=Math.floor((b+1-m)/1),w=0;w<d;w+=1)R="\u2588",m<=w&&w<_&&m<=b&&b<_&&g.isDark(C,Math.floor((w-m)/1))&&(R=" "),m<=w&&w<_&&m<=b+1&&b+1<_&&g.isDark(T,Math.floor((w-m)/1))?R+=" ":R+="\u2588",B+=h<1&&b+1>=_?k[R]:$[R];B+=`
`}return d%2&&h>0?B.substring(0,B.length-d-1)+Array(d+1).join("\u2580"):B.substring(0,B.length-1)};return g.createASCII=function(h,v){if(h=h||1,h<2)return _i(v);h-=1,v=typeof v>"u"?h*2:v;let d=g.getModuleCount()*h+v*2,m=v,_=d-v,b,w,C,T,R=Array(h+1).join("\u2588\u2588"),$=Array(h+1).join("  "),k="",B="";for(b=0;b<d;b+=1){for(C=Math.floor((b-m)/h),B="",w=0;w<d;w+=1)T=1,m<=w&&w<_&&m<=b&&b<_&&g.isDark(C,Math.floor((w-m)/h))&&(T=0),B+=T?R:$;for(C=0;C<h;C+=1)k+=B+`
`}return k.substring(0,k.length-1)},g.renderTo2dContext=function(h,v){v=v||2;let d=g.getModuleCount();for(let m=0;m<d;m++)for(let _=0;_<d;_++)h.fillStyle=g.isDark(m,_)?"black":"white",h.fillRect(_*v,m*v,v,v)},g};bt.stringToBytes=function(r){let t=[];for(let e=0;e<r.length;e+=1){let n=r.charCodeAt(e);t.push(n&255)}return t};bt.createStringToBytes=function(r,t){let e=(function(){let i=Dc(r),o=function(){let c=i.read();if(c==-1)throw"eof";return c},a=0,s={};for(;;){let c=i.read();if(c==-1)break;let l=o(),g=o(),u=o(),p=String.fromCharCode(c<<8|l),y=g<<8|u;s[p]=y,a+=1}if(a!=t)throw a+" != "+t;return s})(),n=63;return function(i){let o=[];for(let a=0;a<i.length;a+=1){let s=i.charCodeAt(a);if(s<128)o.push(s);else{let c=e[i.charAt(a)];typeof c=="number"?(c&255)==c?o.push(c):(o.push(c>>>8),o.push(c&255)):o.push(n)}}return o}};var L={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Lt={L:1,M:0,Q:3,H:2},tt={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},et=(function(){let r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,i={},o=function(a){let s=0;for(;a!=0;)s+=1,a>>>=1;return s};return i.getBCHTypeInfo=function(a){let s=a<<10;for(;o(s)-o(t)>=0;)s^=t<<o(s)-o(t);return(a<<10|s)^n},i.getBCHTypeNumber=function(a){let s=a<<12;for(;o(s)-o(e)>=0;)s^=e<<o(s)-o(e);return a<<12|s},i.getPatternPosition=function(a){return r[a-1]},i.getMaskFunction=function(a){switch(a){case tt.PATTERN000:return function(s,c){return(s+c)%2==0};case tt.PATTERN001:return function(s,c){return s%2==0};case tt.PATTERN010:return function(s,c){return c%3==0};case tt.PATTERN011:return function(s,c){return(s+c)%3==0};case tt.PATTERN100:return function(s,c){return(Math.floor(s/2)+Math.floor(c/3))%2==0};case tt.PATTERN101:return function(s,c){return s*c%2+s*c%3==0};case tt.PATTERN110:return function(s,c){return(s*c%2+s*c%3)%2==0};case tt.PATTERN111:return function(s,c){return(s*c%3+(s+c)%2)%2==0};default:throw"bad maskPattern:"+a}},i.getErrorCorrectPolynomial=function(a){let s=Dt([1],0);for(let c=0;c<a;c+=1)s=s.multiply(Dt([1,nt.gexp(c)],0));return s},i.getLengthInBits=function(a,s){if(1<=s&&s<10)switch(a){case L.MODE_NUMBER:return 10;case L.MODE_ALPHA_NUM:return 9;case L.MODE_8BIT_BYTE:return 8;case L.MODE_KANJI:return 8;default:throw"mode:"+a}else if(s<27)switch(a){case L.MODE_NUMBER:return 12;case L.MODE_ALPHA_NUM:return 11;case L.MODE_8BIT_BYTE:return 16;case L.MODE_KANJI:return 10;default:throw"mode:"+a}else if(s<41)switch(a){case L.MODE_NUMBER:return 14;case L.MODE_ALPHA_NUM:return 13;case L.MODE_8BIT_BYTE:return 16;case L.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+s},i.getLostPoint=function(a){let s=a.getModuleCount(),c=0;for(let u=0;u<s;u+=1)for(let p=0;p<s;p+=1){let y=0,S=a.isDark(u,p);for(let O=-1;O<=1;O+=1)if(!(u+O<0||s<=u+O))for(let M=-1;M<=1;M+=1)p+M<0||s<=p+M||O==0&&M==0||S==a.isDark(u+O,p+M)&&(y+=1);y>5&&(c+=3+y-5)}for(let u=0;u<s-1;u+=1)for(let p=0;p<s-1;p+=1){let y=0;a.isDark(u,p)&&(y+=1),a.isDark(u+1,p)&&(y+=1),a.isDark(u,p+1)&&(y+=1),a.isDark(u+1,p+1)&&(y+=1),(y==0||y==4)&&(c+=3)}for(let u=0;u<s;u+=1)for(let p=0;p<s-6;p+=1)a.isDark(u,p)&&!a.isDark(u,p+1)&&a.isDark(u,p+2)&&a.isDark(u,p+3)&&a.isDark(u,p+4)&&!a.isDark(u,p+5)&&a.isDark(u,p+6)&&(c+=40);for(let u=0;u<s;u+=1)for(let p=0;p<s-6;p+=1)a.isDark(p,u)&&!a.isDark(p+1,u)&&a.isDark(p+2,u)&&a.isDark(p+3,u)&&a.isDark(p+4,u)&&!a.isDark(p+5,u)&&a.isDark(p+6,u)&&(c+=40);let l=0;for(let u=0;u<s;u+=1)for(let p=0;p<s;p+=1)a.isDark(p,u)&&(l+=1);let g=Math.abs(100*l/s/s-50)/5;return c+=g*10,c},i})(),nt=(function(){let r=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)r[n]=1<<n;for(let n=8;n<256;n+=1)r[n]=r[n-4]^r[n-5]^r[n-6]^r[n-8];for(let n=0;n<255;n+=1)t[r[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return r[n]},e})(),Dt=function(r,t){if(typeof r.length>"u")throw r.length+"/"+t;let e=(function(){let i=0;for(;i<r.length&&r[i]==0;)i+=1;let o=new Array(r.length-i+t);for(let a=0;a<r.length-i;a+=1)o[a]=r[a+i];return o})(),n={};return n.getAt=function(i){return e[i]},n.getLength=function(){return e.length},n.multiply=function(i){let o=new Array(n.getLength()+i.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let s=0;s<i.getLength();s+=1)o[a+s]^=nt.gexp(nt.glog(n.getAt(a))+nt.glog(i.getAt(s)));return Dt(o,0)},n.mod=function(i){if(n.getLength()-i.getLength()<0)return n;let o=nt.glog(n.getAt(0))-nt.glog(i.getAt(0)),a=new Array(n.getLength());for(let s=0;s<n.getLength();s+=1)a[s]=n.getAt(s);for(let s=0;s<i.getLength();s+=1)a[s]^=nt.gexp(nt.glog(i.getAt(s))+o);return Dt(a,0).mod(i)},n},ai=(function(){let r=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(i,o){let a={};return a.totalCount=i,a.dataCount=o,a},e={},n=function(i,o){switch(o){case Lt.L:return r[(i-1)*4+0];case Lt.M:return r[(i-1)*4+1];case Lt.Q:return r[(i-1)*4+2];case Lt.H:return r[(i-1)*4+3];default:return}};return e.getRSBlocks=function(i,o){let a=n(i,o);if(typeof a>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+o;let s=a.length/3,c=[];for(let l=0;l<s;l+=1){let g=a[l*3+0],u=a[l*3+1],p=a[l*3+2];for(let y=0;y<g;y+=1)c.push(t(u,p))}return c},e})(),si=function(){let r=[],t=0,e={};return e.getBuffer=function(){return r},e.getAt=function(n){let i=Math.floor(n/8);return(r[i]>>>7-n%8&1)==1},e.put=function(n,i){for(let o=0;o<i;o+=1)e.putBit((n>>>i-o-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let i=Math.floor(t/8);r.length<=i&&r.push(0),n&&(r[i]|=128>>>t%8),t+=1},e},kc=function(r){let t=L.MODE_NUMBER,e=r,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let s=e,c=0;for(;c+2<s.length;)a.put(i(s.substring(c,c+3)),10),c+=3;c<s.length&&(s.length-c==1?a.put(i(s.substring(c,c+1)),4):s.length-c==2&&a.put(i(s.substring(c,c+2)),7))};let i=function(a){let s=0;for(let c=0;c<a.length;c+=1)s=s*10+o(a.charAt(c));return s},o=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Rc=function(r){let t=L.MODE_ALPHA_NUM,e=r,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,s=0;for(;s+1<a.length;)o.put(i(a.charAt(s))*45+i(a.charAt(s+1)),11),s+=2;s<a.length&&o.put(i(a.charAt(s)),6)};let i=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;if("A"<=o&&o<="Z")return o.charCodeAt(0)-65+10;switch(o){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+o}};return n},Pc=function(r){let t=L.MODE_8BIT_BYTE,e=r,n=bt.stringToBytes(r),i={};return i.getMode=function(){return t},i.getLength=function(o){return n.length},i.write=function(o){for(let a=0;a<n.length;a+=1)o.put(n[a],8)},i},Mc=function(r){let t=L.MODE_KANJI,e=r,n=bt.stringToBytes;(function(a,s){let c=n(a);if(c.length!=2||(c[0]<<8|c[1])!=s)throw"sjis not supported."})("\u53CB",38726);let i=n(r),o={};return o.getMode=function(){return t},o.getLength=function(a){return~~(i.length/2)},o.write=function(a){let s=i,c=0;for(;c+1<s.length;){let l=(255&s[c])<<8|255&s[c+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(c+1)+"/"+l;l=(l>>>8&255)*192+(l&255),a.put(l,13),c+=2}if(c<s.length)throw"illegal char at "+(c+1)},o},ci=function(){let r=[],t={};return t.writeByte=function(e){r.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,i){n=n||0,i=i||e.length;for(let o=0;o<i;o+=1)t.writeByte(e[o+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return r},t.toString=function(){let e="";e+="[";for(let n=0;n<r.length;n+=1)n>0&&(e+=","),e+=r[n];return e+="]",e},t},Lc=function(){let r=0,t=0,e=0,n="",i={},o=function(s){n+=String.fromCharCode(a(s&63))},a=function(s){if(s<0)throw"n:"+s;if(s<26)return 65+s;if(s<52)return 97+(s-26);if(s<62)return 48+(s-52);if(s==62)return 43;if(s==63)return 47;throw"n:"+s};return i.writeByte=function(s){for(r=r<<8|s&255,t+=8,e+=1;t>=6;)o(r>>>t-6),t-=6},i.flush=function(){if(t>0&&(o(r<<6-t),r=0,t=0),e%3!=0){let s=3-e%3;for(let c=0;c<s;c+=1)n+="="}},i.toString=function(){return n},i},Dc=function(r){let t=r,e=0,n=0,i=0,o={};o.read=function(){for(;i<8;){if(e>=t.length){if(i==0)return-1;throw"unexpected end of file./"+i}let c=t.charAt(e);if(e+=1,c=="=")return i=0,-1;if(c.match(/^\s$/))continue;n=n<<6|a(c.charCodeAt(0)),i+=6}let s=n>>>i-8&255;return i-=8,s};let a=function(s){if(65<=s&&s<=90)return s-65;if(97<=s&&s<=122)return s-97+26;if(48<=s&&s<=57)return s-48+52;if(s==43)return 62;if(s==47)return 63;throw"c:"+s};return o},Bc=function(r,t){let e=r,n=t,i=new Array(r*t),o={};o.setPixel=function(l,g,u){i[g*e+l]=u},o.write=function(l){l.writeString("GIF87a"),l.writeShort(e),l.writeShort(n),l.writeByte(128),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(255),l.writeByte(255),l.writeByte(255),l.writeString(","),l.writeShort(0),l.writeShort(0),l.writeShort(e),l.writeShort(n),l.writeByte(0);let g=2,u=s(g);l.writeByte(g);let p=0;for(;u.length-p>255;)l.writeByte(255),l.writeBytes(u,p,255),p+=255;l.writeByte(u.length-p),l.writeBytes(u,p,u.length-p),l.writeByte(0),l.writeString(";")};let a=function(l){let g=l,u=0,p=0,y={};return y.write=function(S,O){if(S>>>O)throw"length over";for(;u+O>=8;)g.writeByte(255&(S<<u|p)),O-=8-u,S>>>=8-u,p=0,u=0;p=S<<u|p,u=u+O},y.flush=function(){u>0&&g.writeByte(p)},y},s=function(l){let g=1<<l,u=(1<<l)+1,p=l+1,y=c();for(let U=0;U<g;U+=1)y.add(String.fromCharCode(U));y.add(String.fromCharCode(g)),y.add(String.fromCharCode(u));let S=ci(),O=a(S);O.write(g,p);let M=0,N=String.fromCharCode(i[M]);for(M+=1;M<i.length;){let U=String.fromCharCode(i[M]);M+=1,y.contains(N+U)?N=N+U:(O.write(y.indexOf(N),p),y.size()<4095&&(y.size()==1<<p&&(p+=1),y.add(N+U)),N=U)}return O.write(y.indexOf(N),p),O.write(u,p),O.flush(),S.toByteArray()},c=function(){let l={},g=0,u={};return u.add=function(p){if(u.contains(p))throw"dup key:"+p;l[p]=g,g+=1},u.size=function(){return g},u.indexOf=function(p){return l[p]},u.contains=function(p){return typeof l[p]<"u"},u};return o},Ic=function(r,t,e){let n=Bc(r,t);for(let s=0;s<t;s+=1)for(let c=0;c<r;c+=1)n.setPixel(c,s,e(c,s));let i=ci();n.write(i);let o=Lc(),a=i.toByteArray();for(let s=0;s<a.length;s+=1)o.writeByte(a[s]);return o.flush(),"data:image/gif;base64,"+o},li=bt,Lu=bt.stringToBytes;var di={code128:"CODE128",ean13:"EAN13",ean8:"EAN8",upca:"UPC",code39:"CODE39"};function _n(r){return r==="qr"||r in di}function fi(r,t,e){for(;r.firstChild;)r.removeChild(r.firstChild);if(r.removeAttribute("viewBox"),e==="qr")return Nc(r,t);let n=di[e];if(!n)return!1;let i=!0;try{(0,ui.default)(r,t.replace(/\s+/g,""),{format:n,displayValue:!1,background:"#ffffff",lineColor:"#000000",width:3,height:140,margin:16,fontSize:22,valid:o=>{i=o}})}catch{i=!1}if(i){let o=r.getAttribute("width"),a=r.getAttribute("height");o&&a&&(r.setAttribute("viewBox",`0 0 ${parseFloat(o)} ${parseFloat(a)}`),r.removeAttribute("width"),r.removeAttribute("height"),r.style.removeProperty("transform"))}return i}function Nc(r,t){try{let e=li(0,"M");e.addData(t),e.make();let n=e.getModuleCount(),i=4,o=n+i*2;r.setAttribute("viewBox",`0 0 ${o} ${o}`),r.setAttribute("shape-rendering","crispEdges");let a="http://www.w3.org/2000/svg",s=document.createElementNS(a,"rect");s.setAttribute("width",String(o)),s.setAttribute("height",String(o)),s.setAttribute("fill","#ffffff"),r.appendChild(s);let c="";for(let g=0;g<n;g++)for(let u=0;u<n;u++)e.isDark(g,u)&&(c+=`M${u+i} ${g+i}h1v1h-1z`);let l=document.createElementNS(a,"path");return l.setAttribute("d",c),l.setAttribute("fill","#000000"),r.appendChild(l),!0}catch{return!1}}var hi=96,oe=class extends H{constructor(){super();this._suggestSeq=0;this._suppressClick=!1;this._onEscape=e=>{e.key==="Escape"&&(this._overlayCard?this._overlayCard=void 0:this._edit&&(this._edit=void 0))};this._config={type:"custom:trolley-card"},this._tab="all",this._shopMode=!1,this._doneOpen=!1,this._settingsOpen=!1,this._input="",this._newShop=null,this._suggestions=[],this._activeSuggestion=-1}static{this.properties={_config:{state:!0},_state:{state:!0},_tab:{state:!0},_shopMode:{state:!0},_doneOpen:{state:!0},_edit:{state:!0},_settingsOpen:{state:!0},_overlayCard:{state:!0},_toast:{state:!0},_input:{state:!0},_newShop:{state:!0},_suggestions:{state:!0},_activeSuggestion:{state:!0}}}static getStubConfig(){return{shop:"all",compact:!1}}static getConfigElement(){return document.createElement("trolley-card-editor")}setConfig(e){if(!e)throw new Error("Invalid configuration");let n=this._config?.shop;this._config={...e},e.shop!==n&&(this._tab=e.shop||"all")}getCardSize(){return 3+Math.min(10,this._state?.items.filter(e=>!e.done).length??3)}getGridOptions(){return{columns:"full",min_columns:6,rows:"auto"}}set hass(e){this._hass=e,e?.connection&&e.connection!==this._conn&&this.isConnected&&this._subscribe()}get hass(){return this._hass}connectedCallback(){super.connectedCallback(),this._hass?.connection&&this._subscribe(),window.addEventListener("keydown",this._onEscape)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this._onEscape),this._unsubscribe(),window.clearTimeout(this._toastTimer),window.clearTimeout(this._suggestTimer)}_subscribe(){let e=this._hass;e?.connection&&(this._unsub&&this._conn===e.connection||(this._unsubscribe(),this._conn=e.connection,this._unsub=e.connection.subscribeMessage(n=>{n?.state&&(this._state={...n.state,shops:Ft(n.state.shops)})},{type:"trolley/subscribe"}).catch(n=>{this._showError(n),this._unsub=void 0})))}_unsubscribe(){let e=this._unsub;this._unsub=void 0,this._conn=void 0,e?.then(n=>n?.()).catch(()=>{})}async _ws(e){if(!this._hass)throw new Error("Not connected");return this._hass.callWS(e)}_showToast(e,n=5e3){window.clearTimeout(this._toastTimer),this._toast=e,this._toastTimer=window.setTimeout(()=>this._toast=void 0,n)}_showError(e){this._showToast({text:f.error(Xt(e)),error:!0},6e3)}get _shop(){return this._state?.shops.find(e=>e.id===this._tab)}_patchItems(e){this._state&&(this._state={...this._state,items:e(this._state.items)})}async _toggleDone(e){let n=!e.done,i=this._state;this._patchItems(o=>o.map(a=>a.id===e.id?{...a,done:n,completed:n?new Date().toISOString():null}:a));try{await this._ws({type:"trolley/item/update",item_id:e.id,done:n})}catch(o){this._state&&i&&(this._state=i),this._showError(o)}}_parseShopToken(e){let n=this._state?.shops??[],i;return{name:e.replace(/(^|\s)@(\S+)/g,(a,s,c)=>{let l=c.toLowerCase().replace(/[^a-z0-9]/g,"");if(!l)return a;let g=n.find(u=>u.id===l||u.name.toLowerCase().replace(/[^a-z0-9]/g,"").startsWith(l));return g?(i=g.id,s):a}).replace(/\s+/g," ").trim(),shopId:i}}async _addItem(e,n){let{name:i,shopId:o}=this._parseShopToken(e);if(!i)return;let a=o!==void 0?o:this._newShop;this._input="",this._suggestions=[],this._activeSuggestion=-1;let s={type:"trolley/item/add",name:i};a&&(s.shop_id=a),n&&(s.section_id=n);let c;if(n&&this._state){c=`tmp-${Date.now()}`;let l={id:c,name:i,quantity:"",note:"",section_id:n,shop_id:a??null,done:!1,added_by:this._state.user_id,added_by_name:this._hass?.user?.name??null,created:new Date().toISOString(),completed:null};this._patchItems(g=>[...g,l])}try{await this._ws(s)}catch(l){c&&this._patchItems(g=>g.filter(u=>u.id!==c)),this._input=e,this._showError(l)}}async _removeItem(e){this._patchItems(n=>n.filter(i=>i.id!==e.id));try{await this._ws({type:"trolley/item/remove",item_id:e.id}),this._showToast({text:f.removed(e.name),action:{label:f.undo,run:()=>this._restoreItem(e)}})}catch(n){this._showError(n)}}async _restoreItem(e){this._toast=void 0;let n={type:"trolley/item/add",name:e.name,section_id:e.section_id};e.quantity&&(n.quantity=e.quantity),e.note&&(n.note=e.note),e.shop_id&&(n.shop_id=e.shop_id);try{let i=await this._ws(n);e.done&&i?.id&&await this._ws({type:"trolley/item/update",item_id:i.id,done:!0})}catch(i){this._showError(i)}}async _clearDone(){let e=this._tab;this._patchItems(n=>n.filter(i=>!(i.done&&(e==="all"||i.shop_id===e||i.shop_id==null))));try{await this._ws(e==="all"?{type:"trolley/items/clear_done"}:{type:"trolley/items/clear_done",shop_id:e}),this._showToast({text:f.cleared},2500)}catch(n){this._showError(n)}}_onInput(e){this._input=e.target.value,this._activeSuggestion=-1,window.clearTimeout(this._suggestTimer);let n=this._parseShopToken(this._input).name;if(!n){this._suggestions=[];return}this._suggestTimer=window.setTimeout(async()=>{let i=++this._suggestSeq;try{let o=await this._ws({type:"trolley/suggest",query:n});i===this._suggestSeq&&this._input&&(this._suggestions=(o??[]).slice(0,8))}catch{}},150)}_onKeyDown(e){let n=this._suggestions.length;if(e.key==="ArrowDown"&&n)e.preventDefault(),this._activeSuggestion=(this._activeSuggestion+1)%n;else if(e.key==="ArrowUp"&&n)e.preventDefault(),this._activeSuggestion=(this._activeSuggestion-1+n)%n;else if(e.key==="Escape")this._suggestions=[],this._activeSuggestion=-1;else if(e.key==="Enter"&&!e.isComposing){e.preventDefault();let i=this._suggestions[this._activeSuggestion];i?this._pickSuggestion(i):this._addFromInput()}}_addFromInput(){let e=this._input.trim();if(!e)return;let n=this._parseShopToken(e).name.toLowerCase(),i=this._suggestions.find(o=>o.name.toLowerCase()===n);this._addItem(e,i?.section_id)}_pickSuggestion(e){let n=/(^|\s)@\S+/.exec(this._input)?.[0]??"";this._addItem(`${e.name}${n}`,e.section_id),this.renderRoot.querySelector(".add-input")?.focus()}_onPointerDown(e,n){if(this._shopMode||e.pointerType==="mouse"&&e.button!==0)return;let i=e.currentTarget,o=i.querySelector(".row"),a=e.clientX,s=e.clientY,c="idle",l=0,g=p=>{if(p.pointerId!==e.pointerId)return;let y=p.clientX-a,S=p.clientY-s;if(c==="idle"){if(Math.abs(S)>10&&Math.abs(S)>Math.abs(y))c="scroll";else if(y<-10&&Math.abs(y)>Math.abs(S)){c="swipe";try{i.setPointerCapture(e.pointerId)}catch{}i.classList.add("swiping")}}c==="swipe"&&(l=Math.min(0,y),o.style.transform=`translateX(${l}px)`,i.classList.toggle("armed",l<-hi))},u=p=>{if(p.pointerId!==e.pointerId||(i.removeEventListener("pointermove",g),i.removeEventListener("pointerup",u),i.removeEventListener("pointercancel",u),i.classList.remove("swiping"),c!=="swipe"))return;if(this._suppressClick=!0,setTimeout(()=>this._suppressClick=!1,50),!(p.type==="pointercancel")&&l<-hi){o.style.transform="translateX(-110%)";let S=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;setTimeout(()=>this._removeItem(n),S?0:160)}else o.style.transform="",i.classList.remove("armed")};i.addEventListener("pointermove",g),i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u)}_openEdit(e){this._suppressClick||this._shopMode||e.id.startsWith("tmp-")||(this._edit={id:e.id,name:e.name,quantity:e.quantity??"",note:e.note??"",shop_id:e.shop_id,section_id:e.section_id})}async _saveEdit(){let e=this._edit,n=this._state?.items.find(l=>l.id===e?.id);if(!e||!n){this._edit=void 0;return}let i={type:"trolley/item/update",item_id:n.id},o=e.name.trim();if(o&&o!==n.name&&(i.name=o),e.quantity.trim()!==(n.quantity??"")&&(i.quantity=e.quantity.trim()),e.note.trim()!==(n.note??"")&&(i.note=e.note.trim()),e.shop_id!==n.shop_id&&(i.shop_id=e.shop_id),e.section_id!==n.section_id&&(i.section_id=e.section_id),this._edit=void 0,Object.keys(i).length===2)return;let{type:a,item_id:s,...c}=i;this._patchItems(l=>l.map(g=>g.id===n.id?{...g,...c}:g));try{await this._ws(i)}catch(l){this._showError(l)}}_deleteFromEdit(){let e=this._state?.items.find(n=>n.id===this._edit?.id);this._edit=void 0,e&&this._removeItem(e)}_openSettings(){this._settingsOpen=!0}willUpdate(e){e.has("_state")&&this._state&&this._tab!=="all"&&!this._shop&&(this._tab="all",this._shopMode=!1)}render(){let e=this._state,n=this._shop,i=n?.color,o=i?`--tr-accent:${i};--tr-on-accent:${me(i)}`:"";return x`
      <ha-card style=${o} class=${this._shopMode?"shop-mode":this._config.compact?"compact":""}>
        ${e?this._renderBody(e,n):x`<div class="empty">${f.loading}</div>`}
      </ha-card>
      ${this._edit&&e?this._renderEdit(e):E}
      ${this._settingsOpen&&e?x`<trolley-settings
            .hass=${this._hass}
            .state=${e}
            @close=${()=>this._settingsOpen=!1}
            @toast=${a=>this._showToast({text:a.detail})}
            @error=${a=>this._showError(a.detail)}
          ></trolley-settings>`:E}
      ${this._overlayCard?this._renderOverlay(this._overlayCard):E}
      ${this._toast?this._renderToast(this._toast):E}
    `}_renderBody(e,n){let i=jn(e.items,this._tab),o=i.filter(l=>!l.done),a=i.filter(l=>l.done),s=zn(e,o,n),c=n?e.loyalty_cards.filter(l=>l.shop_id===n.id):[];return x`
      ${this._renderTabs(e,n)}
      ${this._shopMode&&c.length?x`<div class="loyalty">
            ${c.map(l=>x`<button class="loyalty-btn" @click=${()=>this._overlayCard=l}>
                <ha-icon icon="mdi:card-account-details-outline"></ha-icon>
                <span>${f.showCard(l.name)}</span>
              </button>`)}
          </div>`:E}
      ${this._renderAddBar(e)}
      <div class="list">
        ${s.length===0?x`<div class="empty">
              <ha-icon icon="mdi:cart-outline"></ha-icon>
              <span>${n?f.emptyShop:f.empty}</span>
            </div>`:s.map(l=>x`<section>
                <h3 class="section-head">
                  <ha-icon icon=${l.section.icon||"mdi:tag-outline"}></ha-icon>${l.section.name}
                  <span class="count">${l.items.length}</span>
                </h3>
                ${ve(l.items,g=>g.id,g=>this._renderItem(e,g))}
              </section>`)}
        ${a.length?this._renderDone(e,a):E}
      </div>
    `}_renderTabs(e,n){let i=(o,a,s,c)=>{let l=this._tab===o,g=l&&s?`background:${s};color:${me(s)}`:s?`--dot:${s}`:"";return x`<button
        class="tab ${l?"selected":""}"
        role="tab"
        aria-selected=${l?"true":"false"}
        style=${g}
        @click=${()=>{this._tab=o,o==="all"&&(this._shopMode=!1)}}
      >
        ${s&&!l?x`<span class="dot"></span>`:E}
        ${c&&l?x`<ha-icon icon=${c}></ha-icon>`:E}${a}
      </button>`};return x`<div class="top">
      <div class="tabs" role="tablist">
        ${i("all",f.all)} ${e.shops.map(o=>i(o.id,o.name,o.color,o.icon))}
      </div>
      ${n?x`<button
            class="icon-btn ${this._shopMode?"active":""}"
            title=${this._shopMode?f.exitShopMode:f.shopMode}
            aria-label=${this._shopMode?f.exitShopMode:f.shopMode}
            aria-pressed=${this._shopMode?"true":"false"}
            @click=${()=>this._shopMode=!this._shopMode}
          >
            <ha-icon icon=${this._shopMode?"mdi:cart-check":"mdi:cart-outline"}></ha-icon>
          </button>`:E}
      ${this._shopMode?E:x`<button class="icon-btn" title=${f.settings} aria-label=${f.settings} @click=${this._openSettings}>
            <ha-icon icon="mdi:cog-outline"></ha-icon>
          </button>`}
    </div>`}_renderAddBar(e){let n=e.shops.find(o=>o.id===this._newShop),i=o=>e.sections.find(a=>a.id===o)?.name??"";return x`<div class="add-wrap">
      <div class="add-bar">
        <label class="shop-chip" style=${n?`--dot:${n.color}`:""} title=${f.shopFor}>
          <span class="dot ${n?"":"any"}"></span>
          <span class="chip-label">${n?n.name:f.anyShop}</span>
          <select
            aria-label=${f.shopFor}
            .value=${this._newShop??""}
            @change=${o=>this._newShop=o.target.value||null}
          >
            <option value="">${f.anyShop}</option>
            ${e.shops.map(o=>x`<option value=${o.id} ?selected=${o.id===this._newShop}>${o.name}</option>`)}
          </select>
        </label>
        <input
          class="add-input"
          type="text"
          enterkeyhint="done"
          autocomplete="off"
          autocapitalize="sentences"
          placeholder=${f.addPlaceholder}
          aria-label=${f.addPlaceholder}
          role="combobox"
          aria-expanded=${this._suggestions.length?"true":"false"}
          .value=${this._input}
          @input=${this._onInput}
          @keydown=${this._onKeyDown}
          @blur=${()=>setTimeout(()=>this._suggestions=[],150)}
        />
        <button class="add-btn" aria-label=${f.add} ?disabled=${!this._input.trim()} @click=${this._addFromInput}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </div>
      ${this._suggestions.length?x`<ul class="suggestions" role="listbox">
            ${this._suggestions.map((o,a)=>x`<li
                role="option"
                aria-selected=${a===this._activeSuggestion?"true":"false"}
                @pointerdown=${s=>s.preventDefault()}
                @click=${()=>this._pickSuggestion(o)}
              >
                <span>${o.name}</span><span class="sugg-section">${i(o.section_id)}</span>
              </li>`)}
          </ul>`:E}
    </div>`}_renderItem(e,n){let i=Gn(n),o=this._tab==="all"&&n.shop_id?e.shops.find(c=>c.id===n.shop_id):void 0,a=n.added_by_name??"",s=qn(a);return x`<div class="row-wrap" @pointerdown=${c=>this._onPointerDown(c,n)}>
      <div class="row-delete" aria-hidden="true"><ha-icon icon="mdi:trash-can-outline"></ha-icon></div>
      <div class="row ${n.done?"done":""}" @click=${()=>this._openEdit(n)}>
        <button
          class="check ${n.done?"on":""}"
          role="checkbox"
          aria-checked=${n.done?"true":"false"}
          aria-label=${n.done?`${f.uncheck}: ${n.name}`:`${f.check}: ${n.name}`}
          @click=${c=>{c.stopPropagation(),this._toggleDone(n)}}
        >
          <ha-icon icon="mdi:check"></ha-icon>
        </button>
        <div class="text">
          <div class="name">${n.name}</div>
          ${i?x`<div class="sub">${i}</div>`:E}
        </div>
        ${o?x`<span class="shop-tag" style="--dot:${o.color}" title=${o.name}></span>`:E}
        ${s&&!this._shopMode?x`<span class="who" style="--hue:${Un(a)}" title=${f.addedBy(a)}>${s}</span>`:E}
      </div>
    </div>`}_renderDone(e,n){return x`<section class="done-group">
      <div class="done-head">
        <button class="done-toggle" aria-expanded=${this._doneOpen?"true":"false"} @click=${()=>this._doneOpen=!this._doneOpen}>
          <ha-icon icon=${this._doneOpen?"mdi:chevron-down":"mdi:chevron-right"}></ha-icon>
          ${f.inTrolley(n.length)}
        </button>
        <button class="pill-btn small" @click=${this._clearDone}>
          <ha-icon icon="mdi:broom"></ha-icon>${f.clear}
        </button>
      </div>
      ${this._doneOpen?ve(n,i=>i.id,i=>this._renderItem(e,i)):E}
    </section>`}_renderEdit(e){let n=this._edit,i=a=>this._edit={...n,...a},o=e.items.find(a=>a.id===n.id);return x`<div class="scrim" @click=${a=>a.target===a.currentTarget&&(this._edit=void 0)}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label=${f.editItem}>
        <div class="sheet-handle"></div>
        <div class="sheet-head">
          <h2>${f.editItem}</h2>
          <button class="icon-btn plain" aria-label=${f.close} @click=${()=>this._edit=void 0}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <form class="sheet-body" @submit=${a=>(a.preventDefault(),this._saveEdit())}>
          <div class="field">
            <label for="e-name">${f.name}</label>
            <input id="e-name" class="input" .value=${n.name} @input=${a=>i({name:a.target.value})} />
          </div>
          <div class="field">
            <label for="e-qty">${f.quantity}</label>
            <input id="e-qty" class="input" placeholder=${f.quantityPlaceholder} .value=${n.quantity}
              @input=${a=>i({quantity:a.target.value})} />
          </div>
          <div class="field">
            <label for="e-note">${f.note}</label>
            <input id="e-note" class="input" placeholder=${f.notePlaceholder} .value=${n.note}
              @input=${a=>i({note:a.target.value})} />
          </div>
          <div class="field">
            <label for="e-shop">${f.shop}</label>
            <select id="e-shop" class="select" @change=${a=>i({shop_id:a.target.value||null})}>
              <option value="" ?selected=${!n.shop_id}>${f.anyShop}</option>
              ${e.shops.map(a=>x`<option value=${a.id} ?selected=${a.id===n.shop_id}>${a.name}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="e-section">${f.section}</label>
            <select id="e-section" class="select" @change=${a=>i({section_id:a.target.value})}>
              ${e.sections.map(a=>x`<option value=${a.id} ?selected=${a.id===n.section_id}>${a.name}</option>`)}
            </select>
            ${o&&o.section_id!==n.section_id?x`<div class="hint">${f.sectionLearnHint}</div>`:E}
          </div>
          <button type="submit" hidden></button>
        </form>
        <div class="sheet-foot">
          <button class="pill-btn danger" @click=${this._deleteFromEdit}>
            <ha-icon icon="mdi:trash-can-outline"></ha-icon>${f.delete}
          </button>
          <span class="spacer"></span>
          <button class="pill-btn" @click=${()=>this._edit=void 0}>${f.cancel}</button>
          <button class="pill-btn primary" ?disabled=${!n.name.trim()} @click=${this._saveEdit}>${f.save}</button>
        </div>
      </div>
    </div>`}_renderOverlay(e){return x`<div
      class="overlay"
      role="dialog"
      aria-modal="true"
      aria-label=${e.name}
      @click=${()=>this._overlayCard=void 0}
    >
      <div class="overlay-name">${e.name}</div>
      ${_n(e.format)?x`<svg class="barcode ${e.format==="qr"?"qr":""}"></svg>`:E}
      <div class="overlay-number ${_n(e.format)?"":"big"}">${e.number}</div>
      <div class="overlay-hint">${f.tapToClose}</div>
    </div>`}_renderToast(e){return x`<div class="toast ${e.error?"error":""}" role="status" aria-live="polite">
      <span>${e.text}</span>
      ${e.action?x`<button class="toast-action" @click=${()=>e.action.run()}>${e.action.label}</button>`:E}
    </div>`}updated(e){if(e.has("_overlayCard")&&this._overlayCard){let n=this._overlayCard,i=this.renderRoot.querySelector(".overlay svg.barcode");if(i&&!fi(i,n.number,n.format)){i.remove(),this.renderRoot.querySelector(".overlay-number")?.classList.add("big");let o=this.renderRoot.querySelector(".overlay-hint");o&&(o.textContent=`${f.barcodeError} ${f.tapToClose}`)}}e.has("_edit")&&this._edit&&!e.get("_edit")&&this.renderRoot.querySelector("#e-name")?.focus({preventScroll:!0})}static{this.styles=[dt,G`
      :host {
        display: block;
      }
      ha-card {
        padding: 12px;
        overflow: visible;
        border-radius: var(--ha-card-border-radius, 12px);
      }
      .top {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 10px;
      }
      .tabs {
        flex: 1;
        display: flex;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px;
        margin: -2px;
      }
      .tabs::-webkit-scrollbar {
        display: none;
      }
      .tab {
        flex: none;
        min-height: 44px;
        padding: 0 16px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-weight: 500;
        white-space: nowrap;
        transition: background 0.15s, color 0.15s;
        --mdc-icon-size: 18px;
      }
      .tab.selected {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--dot, var(--tr-accent));
        flex: none;
      }
      .dot.any {
        background: none;
        border: 2px dashed var(--tr-text-2);
      }
      .icon-btn.active {
        background: var(--tr-accent);
        color: var(--tr-on-accent, #fff);
      }

      /* Add bar */
      .add-wrap {
        position: relative;
        margin-bottom: 10px;
      }
      .add-bar {
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: 52px;
        padding: 4px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        border: 1px solid transparent;
        transition: border-color 0.15s;
      }
      .add-bar:focus-within {
        border-color: var(--tr-accent);
      }
      .shop-chip {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 44px;
        max-width: 40%;
        padding: 0 12px;
        border-radius: var(--tr-radius);
        background: var(--tr-fill);
        font-size: 0.85em;
        font-weight: 500;
        cursor: pointer;
        flex: none;
      }
      .chip-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shop-chip select {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
        width: 100%;
      }
      .shop-chip:focus-within {
        outline: 2px solid var(--tr-accent);
      }
      .add-input {
        flex: 1;
        min-width: 0;
        height: 44px;
        border: none;
        outline: none;
        background: none;
        padding: 0 8px;
        font-size: 1em;
      }
      .add-input:focus-visible {
        outline: none;
      }
      .add-input::placeholder {
        color: var(--tr-text-2);
      }
      .add-btn {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: var(--tr-accent);
        color: var(--tr-on-accent, var(--text-primary-color, #fff));
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        transition: opacity 0.15s;
      }
      .add-btn[disabled] {
        opacity: 0.35;
        cursor: default;
      }
      .suggestions {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(100% + 4px);
        z-index: 10;
        list-style: none;
        margin: 0;
        padding: 6px;
        border-radius: 24px;
        background: var(--tr-bg);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.22);
        border: 1px solid var(--tr-divider);
      }
      .suggestions li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        min-height: 44px;
        padding: 0 16px;
        border-radius: 22px;
        cursor: pointer;
      }
      .suggestions li:hover,
      .suggestions li[aria-selected="true"] {
        background: var(--tr-fill);
      }
      .sugg-section {
        color: var(--tr-text-2);
        font-size: 0.85em;
      }

      /* Loyalty */
      .loyalty {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 10px;
      }
      .loyalty-btn {
        min-height: 64px;
        border-radius: var(--tr-radius);
        background: var(--tr-accent);
        color: var(--tr-on-accent, #fff);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        font-size: 1.15em;
        font-weight: 600;
        --mdc-icon-size: 28px;
      }

      /* List */
      .list section + section {
        margin-top: 6px;
      }
      .section-head {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 10px 0 6px;
        padding: 0 14px;
        font-size: 0.85em;
        font-weight: 600;
        letter-spacing: 0.02em;
        color: var(--tr-text-2);
        --mdc-icon-size: 18px;
      }
      .section-head ha-icon {
        color: var(--tr-accent);
      }
      .section-head .count {
        margin-left: auto;
        font-weight: 500;
      }
      .row-wrap {
        position: relative;
        margin-bottom: 6px;
        border-radius: var(--tr-radius);
        overflow: hidden;
        touch-action: pan-y;
        user-select: none;
        -webkit-user-select: none;
      }
      .row-delete {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        padding-right: 22px;
        background: color-mix(in srgb, var(--tr-danger) 55%, transparent);
        color: #fff;
        border-radius: var(--tr-radius);
        opacity: 0;
        transition: background 0.15s;
      }
      .row-wrap.swiping .row-delete,
      .row-wrap.armed .row-delete {
        opacity: 1;
      }
      .row-wrap.armed .row-delete {
        background: var(--tr-danger);
      }
      .row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 56px;
        padding: 6px 8px 6px 6px;
        border-radius: var(--tr-radius);
        background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, var(--tr-bg));
        cursor: pointer;
        transition: transform 0.18s ease-out, background 0.15s;
      }
      .row-wrap.swiping .row {
        transition: none;
      }
      .row:hover {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, var(--tr-bg));
      }
      .check {
        width: 44px;
        height: 44px;
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        position: relative;
        --mdc-icon-size: 20px;
      }
      .check::before {
        content: "";
        position: absolute;
        inset: 8px;
        border-radius: 50%;
        border: 2px solid color-mix(in srgb, var(--tr-accent) 70%, var(--tr-text-2));
        transition: background 0.15s, border-color 0.15s;
      }
      .check ha-icon {
        position: relative;
        opacity: 0;
        color: var(--tr-on-accent, #fff);
        transition: opacity 0.15s;
      }
      .check.on::before {
        background: var(--tr-accent);
        border-color: var(--tr-accent);
      }
      .check.on ha-icon {
        opacity: 1;
      }
      .text {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: 1em;
        font-weight: 500;
        overflow-wrap: anywhere;
      }
      .sub {
        font-size: 0.85em;
        color: var(--tr-text-2);
        margin-top: 2px;
        overflow-wrap: anywhere;
      }
      .row.done .name {
        text-decoration: line-through;
        color: var(--tr-text-2);
      }
      .shop-tag {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--dot);
        flex: none;
      }
      .who {
        width: 32px;
        height: 32px;
        flex: none;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 0.72em;
        font-weight: 700;
        letter-spacing: 0.02em;
        color: hsl(var(--hue) 60% 30%);
        background: hsl(var(--hue) 70% 85%);
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 28px 12px;
        color: var(--tr-text-2);
        text-align: center;
        --mdc-icon-size: 40px;
      }

      /* Done group */
      .done-group {
        margin-top: 12px;
      }
      .done-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
      }
      .done-toggle {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        min-height: 44px;
        padding: 0 12px 0 6px;
        border-radius: var(--tr-radius);
        font-weight: 600;
        color: var(--tr-text-2);
      }
      .done-toggle:hover {
        background: var(--tr-fill);
      }
      .pill-btn.small {
        font-size: 0.9em;
        padding: 0 14px;
        --mdc-icon-size: 18px;
      }

      /* Compact */
      .compact .row {
        min-height: 46px;
        padding-top: 1px;
        padding-bottom: 1px;
      }
      .compact .sub {
        display: inline;
        margin-left: 6px;
      }
      .compact .text {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
      }
      .compact .who {
        width: 28px;
        height: 28px;
      }
      .compact .row-wrap {
        margin-bottom: 4px;
      }

      /* Shop mode */
      .shop-mode .row {
        min-height: 68px;
        cursor: default;
      }
      .shop-mode .row:hover {
        background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, var(--tr-bg));
      }
      .shop-mode .name {
        font-size: 1.2em;
      }
      .shop-mode .sub {
        font-size: 0.95em;
      }
      .shop-mode .check {
        width: 52px;
        height: 52px;
        --mdc-icon-size: 26px;
      }
      .shop-mode .check::before {
        inset: 6px;
      }
      .shop-mode .section-head {
        font-size: 0.95em;
      }

      /* Loyalty overlay */
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 1200;
        background: #fff;
        color: #000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 20px;
        padding: 24px;
        animation: tr-fade 0.15s ease-out;
        cursor: pointer;
      }
      .overlay-name {
        font-size: 1.4em;
        font-weight: 600;
      }
      .barcode {
        width: 100%;
        max-width: 640px;
        height: auto;
        max-height: 50vh;
      }
      .barcode.qr {
        width: min(80vw, 60vh, 420px);
      }
      .overlay-number {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 1.3em;
        letter-spacing: 0.08em;
        text-align: center;
        overflow-wrap: anywhere;
      }
      .overlay-number.big {
        font-size: clamp(1.8em, 9vw, 3.2em);
        font-weight: 600;
      }
      .overlay-hint {
        color: #666;
        font-size: 0.9em;
        text-align: center;
      }

      /* Toast */
      .toast {
        position: fixed;
        left: 50%;
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
        transform: translateX(-50%);
        z-index: 1300;
        display: flex;
        align-items: center;
        gap: 12px;
        width: max-content;
        max-width: calc(100vw - 32px);
        min-height: 48px;
        padding: 6px 6px 6px 20px;
        border-radius: var(--tr-radius);
        background: var(--primary-text-color, #323232);
        color: var(--card-background-color, #fff);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        animation: tr-fade 0.15s ease-out;
      }
      .toast span {
        padding-right: 14px;
      }
      .toast.error {
        background: var(--tr-danger);
        color: #fff;
      }
      .toast-action {
        min-height: 40px;
        padding: 0 16px;
        border-radius: var(--tr-radius);
        font-weight: 600;
        color: var(--primary-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 12%, transparent);
      }
    `]}};var mn=(r,t)=>{customElements.get(r)||customElements.define(r,t)};mn("trolley-card",oe);mn("trolley-card-editor",Kt);mn("trolley-settings",Qt);window.customCards=window.customCards||[];window.customCards.some(r=>r.type==="trolley-card")||window.customCards.push({type:"trolley-card",name:f.cardName,description:f.cardDescription,preview:!0});
