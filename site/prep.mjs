import sharp from 'sharp';
import fs from 'node:fs';
const R='../cook/refs/brand/';
const m={logo:'pfp_clinica.rengel.santa.cruz.webp',drBlack:'pfp_dr.danielcampero.webp',drCream:'dr_portrait_full.png',
 before:'dr_DUl0UeZEpBf.webp',after:'dr_DUl0Mf2EogG.webp',happy:'dr_DUl0fRZkjhF.webp',substrate:'dr_DS-nuT9ERTq.webp',
 veneers:'dr_DTArolKjayu.webp',crowns:'dr_DTQ_4bkkjDp.webp',bridge:'dr_DS5ODM5DW-d.webp',lab:'dr_DLiC4qVsrtX.webp',
 whitening:'dr_DJHmX2Hxrmr.webp',dam:'dr_DTVvCTqEdFr.webp',city:'dr_DFI49_6Sy72.webp'};
fs.mkdirSync('assets',{recursive:true});
for(const [k,f] of Object.entries(m)){ if(!fs.existsSync(R+f)) continue;
 let im=sharp(R+f); if(k==='city') im=im.extract({left:0,top:0,width:640,height:690}); // crop out the reel's burned-in caption
 await im.resize({width:900,height:1100,fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile('assets/'+k+'.webp'); }
