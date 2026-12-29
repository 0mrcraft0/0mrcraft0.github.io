// Regenerate the resolution-independent glass artwork with Node.js.
const fs = require('fs');
const path = require('path');
const add = (a,b) => a.map((x,i)=>x+b[i]);
const sub = (a,b) => a.map((x,i)=>x-b[i]);
const mul = (a,s) => a.map(x=>x*s);
const dot = (a,b) => a.reduce((v,x,i)=>v+x*b[i],0);
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit = a => mul(a,1/Math.hypot(...a));
const clamp = x => Math.max(0,Math.min(1,x));
const center = t => [(2+Math.cos(3*t))*Math.cos(2*t),(2+Math.cos(3*t))*Math.sin(2*t),Math.sin(3*t)];
function surface(t,u) {
  const c=center(t), tangent=unit(sub(center(t+.0001),center(t-.0001)));
  const a=unit(cross(tangent,[0,0,1])), b=unit(cross(tangent,a));
  const twist=2*t+.3;
  const wide=add(mul(a,Math.cos(twist)),mul(b,Math.sin(twist)));
  const thin=add(mul(a,-Math.sin(twist)),mul(b,Math.cos(twist)));
  return add(c,add(mul(wide,.53*Math.cos(u)),mul(thin,.19*Math.sin(u))));
}
function rotate([x,y,z]) {
  let c=Math.cos(.62),s=Math.sin(.62); [y,z]=[c*y-s*z,s*y+c*z];
  c=Math.cos(-.28);s=Math.sin(-.28); [x,z]=[c*x+s*z,-s*x+c*z];
  c=Math.cos(-.32);s=Math.sin(-.32); [x,y]=[c*x-s*y,s*x+c*y];
  return [x,y,z];
}
const point=(t,u)=>rotate(surface(t,u));
const lights=[
  [unit([-1,1,1.6]),[157,113,255],.8,9],
  [unit([1,-.5,1.1]),[255,60,104],.85,12],
  [unit([-.35,1,1]),[231,222,255],1.5,48],
  [unit([1,.7,.5]),[255,183,213],1.1,70]
];
function shade(n,t,u) {
  const facing=Math.abs(n[2]), fresnel=Math.pow(1-facing,2);
  let rgb=[18+15*facing,10+9*facing,40+26*facing];
  const reflected=sub(mul(n,2*n[2]),[0,0,1]);
  for(const [dir,col,power,sharp] of lights) {
    const half=unit(add(dir,[0,0,1]));
    const diffuse=Math.max(0,dot(n,dir))*.16;
    const spec=Math.pow(Math.max(0,dot(n,half)),sharp)*power;
    const env=Math.pow(Math.max(0,dot(reflected,dir)),sharp*.45)*.28;
    rgb=rgb.map((v,i)=>v+col[i]*(diffuse+spec+env));
  }
  const band=Math.pow(Math.max(0,Math.cos(8*reflected[1]+2*reflected[0])),10)*.18;
  const rim=fresnel*(.35+.25*Math.sin(3*t+u));
  return rgb.map((v,i)=>{
    const light=v+[174,149,255][i]*band+[139,99,218][i]*rim;
    return Math.round(light>180 ? 180+75*(1-Math.exp(-(light-180)/75)) : light);
  });
}
const N=480,M=96,tau=2*Math.PI;
let bounds=[Infinity,Infinity,-Infinity,-Infinity];
const vertices=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>{
  const p=point(i*tau/N,j*tau/M);
  bounds=[Math.min(bounds[0],p[0]),Math.min(bounds[1],p[1]),Math.max(bounds[2],p[0]),Math.max(bounds[3],p[1])];
  return p;
}));
const scale=Math.min(610/(bounds[2]-bounds[0]),520/(bounds[3]-bounds[1]));
const cx=(bounds[0]+bounds[2])/2,cy=(bounds[1]+bounds[3])/2;
// Interpolate lighting across the surface and resolve visibility with a depth buffer.
const W=3200,H=2720,pixels=Buffer.alloc(W*H*4),depth=new Float32Array(W*H);
depth.fill(-Infinity);
const mesh=vertices.map((row,i)=>row.map((p,j)=>{
  const t=i*tau/N,u=j*tau/M;
  const dt=sub(point(t+.0001,u),point(t-.0001,u));
  const du=sub(point(t,u+.0001),point(t,u-.0001));
  return {x:(400+(p[0]-cx)*scale)*W/800,y:(337-(p[1]-cy)*scale)*H/680,z:p[2],c:shade(unit(cross(du,dt)),t,u)};
}));
function triangle(a,b,c) {
  const det=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
  if(Math.abs(det)<.00001)return;
  const minX=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),maxX=Math.min(W-1,Math.ceil(Math.max(a.x,b.x,c.x)));
  const minY=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),maxY=Math.min(H-1,Math.ceil(Math.max(a.y,b.y,c.y)));
  for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
    const v=((b.y-c.y)*(x+.5-c.x)+(c.x-b.x)*(y+.5-c.y))/det;
    const w=((c.y-a.y)*(x+.5-c.x)+(a.x-c.x)*(y+.5-c.y))/det;
    const q=1-v-w;
    if(v<0||w<0||q<0)continue;
    const z=v*a.z+w*b.z+q*c.z,index=y*W+x;
    if(z<=depth[index])continue;
    depth[index]=z;
    for(let k=0;k<3;k++)pixels[index*4+k]=Math.round(v*a.c[k]+w*b.c[k]+q*c.c[k]);
    pixels[index*4+3]=255;
  }
}
for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const a=mesh[i][j],b=mesh[i+1][j],c=mesh[i+1][j+1],d=mesh[i][j+1];
  triangle(a,b,c);triangle(a,c,d);
}
// Encode an RGBA PNG using only the Node.js standard library.
const zlib=require('zlib');
const crcTable=Array.from({length:256},(_,n)=>{
  let c=n;for(let i=0;i<8;i++)c=(c&1)?0xedb88320^(c>>>1):c>>>1;return c>>>0;
});
function chunk(type,data){
  const name=Buffer.from(type),out=Buffer.alloc(data.length+12);
  out.writeUInt32BE(data.length,0);name.copy(out,4);data.copy(out,8);
  let crc=0xffffffff;for(const b of out.subarray(4,8+data.length))crc=crcTable[(crc^b)&255]^(crc>>>8);
  out.writeUInt32BE((crc^0xffffffff)>>>0,8+data.length);return out;
}
const header=Buffer.alloc(13);header.writeUInt32BE(W,0);header.writeUInt32BE(H,4);header[8]=8;header[9]=6;
const rows=Buffer.alloc((W*4+1)*H);
for(let y=0;y<H;y++)pixels.copy(rows,y*(W*4+1)+1,y*W*4,(y+1)*W*4);
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))]);
const target=path.join(__dirname,'..','assets','glass-knot.webp');
require('sharp')(png).webp({lossless:true,effort:6}).toFile(target)
  .then(({size})=>console.log(target,W+' × '+H,Math.round(size/1024)+' KB'))
  .catch(error=>{console.error(error);process.exitCode=1;});
