(()=>{"use strict";
const cfg=window.ADAK_CONFIG?.FIREBASE||{};const valid=cfg.apiKey&&cfg.apiKey!=="PASTE_API_KEY"&&cfg.projectId&&cfg.projectId!=="YOUR_PROJECT_ID";
window.ADAK_CLOUD={ready:false,enabled:false,user:null,error:null};
if(!valid||!window.firebase){console.warn("ADAK Cloud is not configured yet. Local preview mode is active.");return;}
try{
 if(!firebase.apps.length)firebase.initializeApp(cfg);
 const auth=firebase.auth(),db=firebase.firestore();
 const DATA_KEY='adak_education_data_v1',RES_KEY='adak_drive_resources_v1';
 let applyingRemote=false,writeTimers={};
 const originalSet=Storage.prototype.setItem;
 Storage.prototype.setItem=function(key,value){originalSet.call(this,key,value);if(applyingRemote)return;if(key!==DATA_KEY&&key!==RES_KEY)return;clearTimeout(writeTimers[key]);writeTimers[key]=setTimeout(async()=>{if(!auth.currentUser)return;try{await db.collection('adakPublic').doc(key===DATA_KEY?'siteData':'resources').set({payload:JSON.parse(value||'{}'),updatedAt:firebase.firestore.FieldValue.serverTimestamp()})}catch(e){console.error('Cloud save failed:',e);window.dispatchEvent(new CustomEvent('adak:cloud-error',{detail:e}))}},250)};
 let subscribed=false;function subscribe(){if(subscribed)return;subscribed=true;['siteData','resources'].forEach((docName)=>db.collection('adakPublic').doc(docName).onSnapshot(s=>{if(!s.exists)return;const key=docName==='siteData'?DATA_KEY:RES_KEY;const payload=s.data().payload;applyingRemote=true;originalSet.call(localStorage,key,JSON.stringify(payload));applyingRemote=false;window.dispatchEvent(new CustomEvent('adak:data-updated',{detail:{key}}));},e=>console.error('Cloud read failed:',e)));}
 auth.onAuthStateChanged(user=>{window.ADAK_CLOUD.user=user;window.ADAK_CLOUD.ready=true;window.dispatchEvent(new CustomEvent('adak:auth-changed',{detail:{user}}));subscribe();});
 window.ADAK_CLOUD.enabled=true;
 window.ADAK_CLOUD.login=(email,password)=>auth.signInWithEmailAndPassword(email,password);
 window.ADAK_CLOUD.logout=()=>auth.signOut();
 window.ADAK_CLOUD.isAdmin=()=>!!auth.currentUser;
 window.ADAK_CLOUD.seed=async()=>{if(!auth.currentUser)throw new Error('Admin login required');const d=await db.collection('adakPublic').doc('siteData').get();if(!d.exists){const local=JSON.parse(localStorage.getItem(DATA_KEY)||'{"courses":[],"materials":[],"quizzes":[],"results":[]}');await db.collection('adakPublic').doc('siteData').set({payload:local,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});}const r=await db.collection('adakPublic').doc('resources').get();if(!r.exists){const local=JSON.parse(localStorage.getItem(RES_KEY)||'[]');await db.collection('adakPublic').doc('resources').set({payload:local,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});}};
}catch(e){window.ADAK_CLOUD.error=e;console.error('ADAK Cloud initialization failed:',e);}
})();