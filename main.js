// js/main.js
document.getElementById('saveBtn').addEventListener('click', guardarRespuestas);
document.getElementById('exportBtn').addEventListener('click', exportarCSV);
document.getElementById('clearBtn').addEventListener('click', borrarGuardado);

function guardarRespuestas(){
  const form = document.getElementById('formEncuesta');
  const data = new FormData(form);
  const obj = {};
  for(const [k,v] of data.entries()) obj[k]=v;
  // Guardar como array de respuestas (para almacenar varias entradas)
  const key = 'respuestasEncuesta';
  const existentes = JSON.parse(localStorage.getItem(key) || '[]');
  existentes.push(obj);
  localStorage.setItem(key, JSON.stringify(existentes));
  alert('Respuestas guardadas correctamente');
  form.reset();
}

function exportarCSV(){
  const key = 'respuestasEncuesta';
  const registros = JSON.parse(localStorage.getItem(key) || '[]');
  if(registros.length===0){ alert('No hay registros para exportar'); return; }
  const headers = Object.keys(registros[0]);
  const csvRows = [];
  csvRows.push(headers.join(','));
  for(const r of registros){
    const row = headers.map(h => '"'+((r[h]||'').toString().replace(/"/g,'""'))+'"');
    csvRows.push(row.join(','));
  }
  const csv = csvRows.join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'respuestas_encuesta.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function borrarGuardado(){
  if(confirm('¿Seguro que desea borrar todas las respuestas guardadas?')){
    localStorage.removeItem('respuestasEncuesta');
    alert('Registros borrados');
  }
}
