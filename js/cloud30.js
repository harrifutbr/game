function settings30(){
  const club=slot>=3;
  const extra=club?'CLUB100K, CLUB1M, CLUB10M, TEAMREADY, CLUBMAX':'STAR100K, ENERGY100, MAXOVERALL';
  return section22(mode06(slot),'Ajustes')+
    panel22('Códigos da carreira',`<p>MONEY100K, MONEY1M, MONEY10M, RESETMONEY, GODMODE, MAX99, MAX99OFF, FOREVER99, ${extra}</p><div class="fields"><label>Código<input id="code" autocomplete="off" placeholder="${club?'CLUB1M':'MONEY1M'}"></label>${action22('Ativar código','cheat()','primary')}<label>Ajustar ${club?'orçamento do clube':'saldo pessoal'}<input id="amount" type="number" placeholder="Valor positivo ou negativo"></label>${action22('Aplicar ajuste','adjust()')}</div>`)+
    panel22('Partida e preferências',`<label><input type="checkbox" ${localStorage.hfMute==='1'?'':'checked'} onchange="localStorage.hfMute=this.checked?'0':'1'"> Ativar som</label><label>Tamanho do time em 2D${select22([['7','7 × 7 (original)'],['11','11 × 11']],localStorage.getItem('hf30-field')||'7',"localStorage.setItem('hf30-field',this.value)")}</label><label>Ritmo da simulação${select22([['slow','Lenta'],['fast','Rápida'],['very','Muito rápida']],localStorage.getItem('hf30-speed')||'fast',"localStorage.setItem('hf30-speed',this.value)")}</label>`)+
    panel22('Backup da carreira',`<div class="fields">${action22('Exportar carreira','exportSave()')}<label>Importar JSON<input type="file" accept=".json" onchange="importSave(this)"></label></div>`)+
    panel22('Backup na nuvem',cloudView30());
}
function cloudView30(){
  const enabled=!!(window.HFB_CONFIG?.url&&window.HFB_CONFIG?.key);
  if(!enabled)return '<p>Opcional. Ative o Supabase do seu projeto usando o SQL e a configuração incluídos no ZIP.</p>';
  return `<p id="cloudStatus" role="status">Entre na sua conta para usar o backup.</p><div class="fields"><label>E-mail<input id="email" type="email" autocomplete="email"></label><label>Senha<input id="password" type="password" autocomplete="current-password"></label></div>
  <div class="actions">${action22('Entrar','auth(false)','primary')}${action22('Criar conta','auth(true)')}${action22('Enviar backup','sync30(true)')}${action22('Restaurar backup','sync30(false)')}${action22('Sair','logout()')}</div>`;
}
async function sync30(upload){
  try{
    const c=await getClient();
    const {data:{user}}=await c.auth.getUser();
    if(!user)throw Error('Entre na conta primeiro.');
    if(upload){
      save();
      const {error}=await c.from('career_backups').upsert({user_id:user.id,slots,updated_at:new Date().toISOString()});
      if(error)throw error;
      status('Backup salvo na nuvem.');
      return;
    }
    const {data,error}=await c.from('career_backups').select('slots').eq('user_id',user.id).maybeSingle();
    if(error)throw error;
    if(!Array.isArray(data?.slots)||!data.slots.length||data.slots.length>9)throw Error('Nenhum backup válido encontrado.');
    if(!confirm('Substituir os espaços locais pelo backup da sua conta?'))return;
    const next=Array.from({length:9},(_,i)=>data.slots[i]||null);
    localStorage.setItem('hfbSlots',JSON.stringify(next));
    slots=next;s=slots[slot];
    if(!s)homePane22='saves';
    render();status('Backup restaurado.');
  }catch(e){status(e.message||'Falha de sincronização.');}
}
