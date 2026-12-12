(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.InLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const MU0=4*Math.PI*1e-7;
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function solenoid(turns,length,radius,mur){
  const N=num(turns,'عدد اللفات'),L=num(length,'طول الملف'),R=num(radius,'نصف قطر الملف'),M=num(mur,'النفاذية النسبية');
  if(N<1||N!==Math.floor(N))throw Error('عدد اللفات يجب أن يكون عددًا صحيحًا أكبر من صفر.');
  if(L<=0)throw Error('طول الملف يجب أن يكون أكبر من صفر.');
  if(R<=0)throw Error('نصف قطر الملف يجب أن يكون أكبر من صفر.');
  if(M<=0)throw Error('النفاذية النسبية يجب أن تكون أكبر من صفر.');
  const area=Math.PI*R*R,henry=MU0*M*N*N*area/L;
  return {henry,area,perMetre:N/L};
}
function inductor(henry,current,rate){
  const L=num(henry,'معامل الحث'),I=num(current,'شدة التيار'),D=num(rate,'معدل تغير التيار');
  if(L<=0)throw Error('معامل الحث يجب أن يكون أكبر من صفر.');
  if(I<0)throw Error('شدة التيار لا تكون سالبة.');
  const emf=Math.abs(L*D),energy=0.5*L*I*I;
  return {emf,energy,rising:D>=0};
}
function rl(henry,resistance,voltage,seconds){
  const L=num(henry,'معامل الحث'),R=num(resistance,'المقاومة'),V=num(voltage,'الجهد'),T=num(seconds,'الزمن');
  if(L<=0)throw Error('معامل الحث يجب أن يكون أكبر من صفر.');
  if(R<=0)throw Error('المقاومة يجب أن تكون أكبر من صفر.');
  if(V<0)throw Error('الجهد لا يكون سالبًا.');
  if(T<0)throw Error('الزمن لا يكون سالبًا.');
  const tau=L/R,final=V/R,current=final*(1-Math.exp(-T/tau)),fraction=final===0?0:current/final;
  return {tau,final,current,fraction};
}
return {solenoid,inductor,rl,fmt};
}));
