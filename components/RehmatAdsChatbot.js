'use client';

import { useEffect, useRef, useState } from "react";
import { findKnowledgeAnswer, suggestedQuestions, welcomeMessage } from "@/lib/rehmat-ads-knowledge";

const initialMessages = [{ id:"welcome", role:"assistant", text:welcomeMessage }];

export default function RehmatAdsChatbot() {
 const [open,setOpen]=useState(false);
 const [messages,setMessages]=useState(initialMessages);
 const [draft,setDraft]=useState("");
 const [typing,setTyping]=useState(false);
 const [lastIntent,setLastIntent]=useState(null);
 const endRef=useRef(null),inputRef=useRef(null),timerRef=useRef(null),launcherRef=useRef(null);

 useEffect(()=>{if(open){endRef.current?.scrollIntoView({behavior:"smooth",block:"end"});inputRef.current?.focus();}},[open,messages,typing]);
 useEffect(()=>()=>{if(timerRef.current)window.clearTimeout(timerRef.current);},[]);
 useEffect(()=>{if(!open)return;const handleKey=e=>{if(e.key==="Escape"){setOpen(false);launcherRef.current?.focus();}};window.addEventListener("keydown",handleKey);return()=>window.removeEventListener("keydown",handleKey);},[open]);

 function sendMessage(value=draft){
  const text=value.trim();
  if(!text||typing)return;
  setMessages(current=>[...current,{id:"user-"+Date.now(),role:"user",text}]);
  setDraft("");setTyping(true);
  const result=findKnowledgeAnswer(text,lastIntent);
  timerRef.current=window.setTimeout(()=>{
   setMessages(current=>[...current,{id:"assistant-"+Date.now(),role:"assistant",text:result.answer,link:result.link}]);
   setLastIntent(result.intent||lastIntent);setTyping(false);
  },420);
 }
 function clearConversation(){
  if(timerRef.current)window.clearTimeout(timerRef.current);
  setMessages(initialMessages);setDraft("");setTyping(false);setLastIntent(null);
 }

 return <>
  <button ref={launcherRef} className="ra-chat-launcher" type="button" aria-label={open?"Close Rehmat Ads assistant":"Open Rehmat Ads assistant"} aria-expanded={open} onClick={()=>setOpen(value=>!value)}>
   <span className="ra-launcher-icon" aria-hidden="true">{open?"×":"✦"}</span><span className="ra-launcher-label">{open?"Close assistant":"Ask Rehmat Ads"}</span>
  </button>
  <section className={"ra-chat-panel"+(open?" is-open":"")} aria-label="Rehmat Ads Assistant" aria-hidden={!open}>
   <header className="ra-chat-header">
    <div className="ra-chat-avatar" aria-hidden="true">RA</div>
    <div className="ra-chat-heading"><strong>Rehmat Ads Assistant</strong><span><i/> Knowledge-base assistant</span></div>
    <button type="button" className="ra-chat-clear" onClick={clearConversation} aria-label="Clear conversation" title="Clear conversation">↻</button>
    <button type="button" className="ra-chat-close" onClick={()=>setOpen(false)} aria-label="Close chat">×</button>
   </header>
   <div className="ra-chat-disclaimer">Static knowledge assistant · Not a live OpenAI chatbot</div>
   <div className="ra-chat-messages" role="log" aria-live="polite" aria-relevant="additions text">
    {messages.map(message=><div key={message.id} className={"ra-message-row "+message.role}>
     {message.role==="assistant"&&<span className="ra-message-avatar" aria-hidden="true">RA</span>}
     <div className="ra-message-bubble"><p>{message.text}</p>{message.link&&<a href={message.link} target="_blank" rel="noopener noreferrer">Message Rehmat on Fiverr ↗</a>}{message.suggestions&&<div className="ra-fallback-suggestions">{message.suggestions.map(question=><button type="button" key={question} onClick={()=>sendMessage(question)}>{question}</button>)}</div>}</div>
    </div>)}
    {typing&&<div className="ra-message-row assistant"><span className="ra-message-avatar" aria-hidden="true">RA</span><div className="ra-typing" aria-label="Assistant is typing"><i/><i/><i/></div></div>}
    <div ref={endRef}/>
   </div>
   {messages.length===1&&<div className="ra-chat-suggestions"><span>POPULAR QUESTIONS</span><div>{suggestedQuestions.map(question=><button type="button" key={question} onClick={()=>sendMessage(question)}>{question}</button>)}</div></div>}
   <form className="ra-chat-form" onSubmit={event=>{event.preventDefault();sendMessage();}}>
    <label className="ra-sr-only" htmlFor="ra-chat-input">Type your message</label>
    <input ref={inputRef} id="ra-chat-input" value={draft} onChange={event=>setDraft(event.target.value)} placeholder="Ask about ads, Business Hub..." autoComplete="off" disabled={typing}/>
    <button type="submit" aria-label="Send message" disabled={!draft.trim()||typing}>↑</button>
   </form>
   <p className="ra-chat-footnote">For account-specific help, contact Rehmat directly through Fiverr.</p>
  </section>
 </>;
}
