// Supabase > Project Settings > API Keys se dono value yahan daalein (sirf publishable/anon key, secret key kabhi nahi)
window.SB={url:'https://wfgysttarmgjyxophmpz.supabase.co',key:'sb_publishable__yKTObpjOFCUDEt5Cf_7xg_SVYvSWFK'};
if(SB.url&&SB.key)try{const x=new XMLHttpRequest();x.open('GET',SB.url+'/rest/v1/content?select=key,value',false);x.setRequestHeader('apikey',SB.key);x.send();if(x.status==200&&window.DATA)for(const r of JSON.parse(x.responseText))DATA[r.key]=r.value}catch(e){console.warn(e)}
