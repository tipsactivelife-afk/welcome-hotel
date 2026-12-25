// Supabase > Project Settings > API Keys se dono value yahan daalein (sirf publishable/anon key, secret key kabhi nahi)
window.SB={url:'',key:''};
if(SB.url&&SB.key)try{const x=new XMLHttpRequest();x.open('GET',SB.url+'/rest/v1/content?select=key,value',false);x.setRequestHeader('apikey',SB.key);x.send();if(x.status==200&&window.DATA)for(const r of JSON.parse(x.responseText))DATA[r.key]=r.value}catch(e){console.warn(e)}
