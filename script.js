
document.addEventListener('DOMContentLoaded',function(){
  var form=document.getElementById('form-busca');
  if(form){form.addEventListener('submit',function(e){e.preventDefault();
    var q=document.getElementById('campo-busca').value.trim();
    if(q) location.href=form.dataset.destino+'?q='+encodeURIComponent(q);});}
  var lista=document.getElementById('resultados');
  if(lista&&window.ARTIGOS){
    var q=(new URLSearchParams(location.search).get('q')||'').toLowerCase();
    var campo=document.getElementById('campo-busca-pagina');
    function render(termo){
      var achados=window.ARTIGOS.filter(function(a){
        return !termo||(a.title+' '+a.category+' '+a.description+' '+a.keyword).toLowerCase().indexOf(termo)>-1;});
      lista.innerHTML=achados.length?achados.map(function(a){
        return '<div class="card resultado"><span class="cat">'+a.category+'</span><h3><a href="'+a.url+'">'+a.title+'</a></h3><p>'+a.description+'</p><a class="ler" href="'+a.url+'">Ler artigo →</a></div>';
      }).join(''):'<p>Nenhum artigo encontrado para essa busca. Tente outra palavra, como “cartão”, “Pix” ou “dívida”.</p>';
    }
    if(campo){campo.value=q;campo.addEventListener('input',function(){render(campo.value.trim().toLowerCase());});}
    render(q);
  }
});
