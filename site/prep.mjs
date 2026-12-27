import sharp from 'sharp';
import fs from 'node:fs';
const R='../cook/refs/brand/';
const m={logo:'pfp_clinica.rengel.santa.cruz.webp',drBlack:'pfp_dr.danielcampero.webp',drCream:'dr_portrait_full.png',
 before:'dr_DUl0UeZEpBf.webp',after:'dr_DUl0Mf2EogG.webp',happy:'dr_DUl0fRZkjhF.webp',substrate:'dr_DS-nuT9ERTq.webp',
 veneers:'dr_DTArolKjayu.webp',crowns:'dr_DTQ_4bkkjDp.webp',bridge:'dr_DS5ODM5DW-d.webp',lab:'dr_DLiC4qVsrtX.webp',
 whitening:'dr_DJHmX2Hxrmr.webp',xray:'dr_DHMMaPEy_Ly.webp',dam:'dr_DTVvCTqEdFr.webp',city:'dr_DFI49_6Sy72.webp'};
fs.mkdirSync('assets',{recursive:true});
for(const [k,f] of Object.entries(m)){ if(!fs.existsSync(R+f)) continue;
 let im=sharp(R+f); if(k==='city') im=im.extract({left:0,top:0,width:640,height:690}); // crop out the reel's burned-in caption
 // same face size and eye height in both halves of the comparison (1440px originals)
 if(k==='before') im=im.extract({left:120,top:262,width:1104,height:1104});
 if(k==='after') im=im.extract({left:89,top:1,width:1171,height:1171});
 if(k==='whitening'){const {width,height}=await sharp(R+f).metadata(); im=im.extract({left:0,top:Math.round(height*.27),width,height:Math.round(height*.68)});}
 await im.resize({width:900,height:1100,fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile('assets/'+k+'.webp'); }
