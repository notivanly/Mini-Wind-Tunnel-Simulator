// AI-assisted educational benchmark draft. Run from repo root with Node.js.
const fs=require('node:fs'), path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function slice(a,b){const i=html.indexOf(a),j=html.indexOf(b,i+1);if(i<0||j<0)throw Error('Source markers missing');return html.slice(i,j);}
function save(rows){fs.writeFileSync(path.join(__dirname,'results.csv'),rows.map(r=>r.join(',')).join('\n')+'\n');}
const MODEL=new Function(slice('var MODEL = {','var A_MIN')+';return MODEL')();
const aero=new Function('MODEL',slice('function clModel(aDeg)','function fmtF(F)')+';return aero')(MODEL);
const rows=[['angle_deg','speed_m_s','density_kg_m3','area_m2','cl','cd','lift_N','drag_N','lift_drag_ratio','stalled']];
for(let a=0;a<=25;a+=.5)for(const V of [10,25,50])for(const rho of [.8,1.225]){const r=aero({a,V,rho,A:1});if(Math.abs(r.ld-r.cl/r.cd)>1e-12)throw Error('Ratio check failed');rows.push([a,V,rho,1,r.cl,r.cd,r.L,r.D,r.ld,r.stalled]);}save(rows);
