'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x};
const rootURL=new URL('../../',document.currentScript.src);
const route=(path='')=>new URL(path,rootURL).href;
const direct=code=>route('?c='+encodeURIComponent(code));
const getJSON=async path=>{const r=await fetch(route(path),{cache:'no-store'});if(!r.ok)throw Error('Bestand niet gevonden: '+path);return r.json()};
const reg=()=>getJSON('opdrachten.json');
const codeNorm=v=>String(v||'').trim().toUpperCase().replace(/\s+/g,'');
const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('efgo:'+key))??fallback}catch{return fallback}};
const save=(key,data)=>{try{localStorage.setItem('efgo:'+key,JSON.stringify(data))}catch{}};
const message=(target,text,type='')=>{target.className='notice '+type;target.textContent=text;target.hidden=!text};
const makeButton=(label,fn,cls='secondary')=>{const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b};
const safeLink=(url)=>{try{let u=new URL(url,rootURL);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}};
const sourceLink=(url,text)=>{const a=el('a','',text);a.href=safeLink(url)||'#';a.target='_blank';a.rel='noopener noreferrer';return a};
async function copyText(text,notice){try{await navigator.clipboard.writeText(text);if(notice)message(notice,'Gekopieerd.','ok')}catch{window.prompt('Kopieer deze tekst:',text)}}
function downloadJSON(name,data){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=el('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function selectOptions(node,values,selected){node.replaceChildren();for(const [v,label] of values){const o=el('option','',label);o.value=v;node.append(o)}if([...node.options].some(o=>o.value===String(selected)))node.value=selected}
function wordCount(s){return s.trim().split(/\s+/).filter(Boolean).length}

// Random, non-semantic mission codes. Uniqueness is enforced against the full register.
const CODE_ALPHABET='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function randomMissionCode(used){let code;do{code=Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>CODE_ALPHABET[b&31]).join('')}while(used.has(code));used.add(code);return code}
