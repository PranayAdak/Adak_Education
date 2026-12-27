/* ADAK Education PDF Resource Store - browser IndexedDB */
(()=>{"use strict";
const DB_NAME="adak_education_resources_v1", STORE="pdfs";
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE,{keyPath:"id"});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function tx(mode,fn){const db=await openDB();return new Promise((resolve,reject)=>{const t=db.transaction(STORE,mode),s=t.objectStore(STORE);let result;try{result=fn(s,resolve,reject)}catch(e){reject(e)}t.oncomplete=()=>db.close();t.onerror=()=>{db.close();reject(t.error)};});}
window.ADAKResources={
 async all(){const db=await openDB();return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).getAll();r.onsuccess=()=>{db.close();resolve(r.result||[])};r.onerror=()=>{db.close();reject(r.error)}})},
 async save(item){const db=await openDB();return new Promise((resolve,reject)=>{const t=db.transaction(STORE,"readwrite");t.objectStore(STORE).put(item);t.oncomplete=()=>{db.close();resolve(true)};t.onerror=()=>{db.close();reject(t.error)}})},
 async remove(id){const db=await openDB();return new Promise((resolve,reject)=>{const t=db.transaction(STORE,"readwrite");t.objectStore(STORE).delete(id);t.oncomplete=()=>{db.close();resolve(true)};t.onerror=()=>{db.close();reject(t.error)}})},
 async get(id){const db=await openDB();return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).get(id);r.onsuccess=()=>{db.close();resolve(r.result||null)};r.onerror=()=>{db.close();reject(r.error)}})}
};
})();