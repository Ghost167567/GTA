
function show(id){
document.querySelectorAll('#content > div').forEach(d=>d.hidden=true);
document.getElementById(id).hidden=false;
}
