// TEMPEL URL /exec Apps Script MEGGER di antara tanda kutip:
const MEGGER_API = 'https://script.google.com/macros/s/AKfycbxgqFEFi3rlndZihZzhq9KEtyqi4rf0aUrfRkuTf_FWFPtWQZqDRV-VRecn2yoVc7Rf/exec';
const BATAS = {res: 5, ins: 1.38};
const GRUP = [
 ['r','Resistansi belitan (Ohm)',['U1 ke U2','V1 ke V2','W1 ke W2']],
 ['g','Resistansi ke Ground (Ohm)',['U1/U2 ke Ground','V1/V2 ke Ground','W1/W2 ke Ground']],
 ['f','Insulation antar fasa 1000 VDC (MΩ)',['U ke V','U ke W','V ke W']],
 ['i','Insulation ke Ground 1000 VDC (MΩ)',['U ke Ground','V ke Ground','W ke Ground']]];
const isiGrup = (d,g) => [0,1,2,3,4,5].map(n=>String(d[g+n]??'').trim().toUpperCase()).filter(v=>v!=='');
function hitung(d){
 const num=v=>Number(v.replace(',','.'));
 const buruk=isiGrup(d,'r').some(v=>!(num(v)<=BATAS.res)) || [...isiGrup(d,'f'),...isiGrup(d,'i')].some(v=>v!=='OL'&&!(num(v)>=BATAS.ins));
 return buruk?'TIDAK BAIK':isiGrup(d,'g').some(v=>v!=='OL')?'PERLU DICEK ULANG':'BAIK';
}
