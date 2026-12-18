(function(){
var MUL={"Services B2B":[4,6],"Technologie":[5,8],"Commerce de détail":[3,5],"Hôtellerie et tourisme":[4,6],"Logistique":[4,6],"Agroalimentaire":[4,6],"Santé":[5,7]};
var $=function(s){return document.querySelector(s)};
var mb=$('#mb'),nav=$('#nav');
if(mb&&nav){
  mb.onclick=function(){
    var open=nav.classList.toggle('open');
    mb.setAttribute('aria-expanded',String(open));
  };
  document.addEventListener('click',function(e){
    if(nav.classList.contains('open')&&!nav.contains(e.target)&&e.target!==mb){
      nav.classList.remove('open');
      mb.setAttribute('aria-expanded','false');
    }
  });
}

/* Page « Entreprises à vendre » : filtres */
var fs=$('#fs'),fc=$('#fc'),dl=$('#dl');
if(fs&&fc&&dl){
  var cards=[].slice.call(dl.children);
  var msg=document.createElement('p');
  msg.textContent='Aucun résultat. Élargissez vos filtres ou créez un profil acheteur pour recevoir des alertes.';
  msg.hidden=true;dl.after(msg);
  var paint=function(){var n=0;cards.forEach(function(c){var ok=(!fs.value||c.dataset.s===fs.value)&&(+c.dataset.c>=(+fc.value||0));c.hidden=!ok;if(ok)n++});msg.hidden=n>0};
  fs.oninput=paint;fc.oninput=paint;
}

/* Page « Évaluation d’entreprise » : simulateur */
var val=$('#val');
if(val)val.onsubmit=function(e){
  e.preventDefault();
  var f=new FormData(val),sec=f.get('Secteur'),eb=+f.get('EBITDA ou bénéfice annuel ($)'),r=MUL[sec]||[4,6];
  var fmt=function(n){return (Math.round(n/1000)*1000).toLocaleString('fr-FR')};
  $('#vr').innerHTML='<div class="res">Fourchette indicative<strong>'+fmt(eb*r[0])+' $ – '+fmt(eb*r[1])+' $</strong><p class="note" style="color:#C9CFDA">Basé sur un multiple de '+r[0]+' à '+r[1]+' fois l’EBITDA pour le secteur '+sec+'. Estimation indicative, non contractuelle.</p><a class="btn" href="rendez-vous.html">Obtenir une analyse approfondie</a></div>';
};

/* Formulaires : confirmation (démo, aucune donnée envoyée) */
document.addEventListener('submit',function(e){
  var f=e.target;
  if(f.dataset&&f.dataset.f){
    e.preventDefault();
    f.outerHTML='<div class="ok" role="status"><h3>Merci, c’est bien reçu.</h3><p>Un Advisor vous répondra sous 48 heures ouvrées. (Démo : aucune donnée n’est envoyée.)</p></div>';
  }
});
})();
