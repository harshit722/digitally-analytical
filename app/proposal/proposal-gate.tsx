"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, FileText, LockKeyhole, Sparkles } from "lucide-react";

export default function ProposalGate({ authenticated }: { authenticated: boolean }) {
  const [unlocked, setUnlocked] = useState(authenticated);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/proposal-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to unlock the workspace.");
      setUnlocked(true);
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{minHeight:"100vh",background:"#141413",color:"#F7F6F2",fontFamily:"'DM Sans',Arial,sans-serif",padding:"32px 6vw 48px"}}>
      <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid #3a3a35",paddingBottom:22}}>
        <a href="https://digitallyanalytical.in" style={{fontSize:18,fontWeight:700,letterSpacing:"-1px",lineHeight:1,textDecoration:"none",color:"inherit"}}>digitally<br/>analytical<span style={{color:"#D4FF33"}}>.</span></a>
        <span style={{fontSize:9,letterSpacing:".16em",textTransform:"uppercase",color:"#aaa99f"}}>Private workspace <span style={{color:"#D4FF33"}}>●</span></span>
      </header>

      {!unlocked ? (
        <section style={{width:"min(100%,440px)",margin:"15vh auto 0"}}>
          <div style={{width:48,height:48,borderRadius:"50%",border:"1px solid #55554d",display:"grid",placeItems:"center",color:"#D4FF33",marginBottom:30}}><LockKeyhole size={19}/></div>
          <p style={{fontSize:10,letterSpacing:".16em",textTransform:"uppercase",color:"#D4FF33"}}>Digitally Analytical / Proposal Studio</p>
          <h1 style={{fontSize:"clamp(42px,7vw,66px)",fontWeight:500,letterSpacing:"-.07em",lineHeight:.98,margin:"18px 0"}}>A better way<br/>to make <i style={{fontFamily:"'Instrument Serif',serif",fontWeight:400}}>proposals.</i></h1>
          <p style={{fontSize:13,lineHeight:1.8,color:"#aaa99f",marginBottom:30}}>This workspace is private. Enter the access password to continue.</p>
          <form onSubmit={unlock}>
            <label htmlFor="proposal-password" style={{display:"block",fontSize:10,color:"#aaa99f",marginBottom:9}}>ACCESS PASSWORD</label>
            <input id="proposal-password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Enter password" style={{width:"100%",background:"#20201e",border:"1px solid #4b4b44",borderRadius:5,padding:"16px 15px",color:"white",fontSize:14,outline:"none"}}/>
            {error && <p role="alert" style={{fontSize:12,color:"#ff9d8f",margin:"12px 0 0"}}>{error}</p>}
            <button disabled={loading} type="submit" style={{width:"100%",marginTop:16,background:"#D4FF33",color:"#141413",border:0,borderRadius:4,padding:"16px",fontWeight:700,fontSize:12,cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>{loading?"Checking…":"Unlock workspace"}<ArrowUpRight size={17}/></button>
          </form>
        </section>
      ) : (
        <section style={{maxWidth:1050,margin:"11vh auto 0"}}>
          <p style={{fontSize:10,letterSpacing:".16em",textTransform:"uppercase",color:"#D4FF33"}}>Private workspace / 001</p>
          <h1 style={{fontSize:"clamp(48px,9vw,100px)",fontWeight:500,letterSpacing:"-.085em",lineHeight:.9,margin:"22px 0 28px"}}>Proposal <i style={{fontFamily:"'Instrument Serif',serif",fontWeight:400}}>Studio.</i></h1>
          <p style={{maxWidth:540,fontSize:14,lineHeight:1.8,color:"#aaa99f"}}>A dedicated space to turn client briefs into considered, evidence-led proposals. The workspace is ready for the source brief.</p>
          <div style={{marginTop:58,border:"1px solid #45453e",borderRadius:8,padding:"clamp(22px,4vw,40px)",background:"#1b1b19"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,color:"#D4FF33",marginBottom:24}}><FileText size={19}/><span style={{fontSize:10,letterSpacing:".14em",textTransform:"uppercase"}}>Next step · Source brief</span></div>
            <h2 style={{fontSize:27,fontWeight:500,letterSpacing:"-.04em",margin:"0 0 12px"}}>Ready for the client PDF.</h2>
            <p style={{fontSize:13,lineHeight:1.8,color:"#aaa99f",maxWidth:600,margin:0}}>Upload the client PDF in our ChatGPT conversation. I’ll use that document as the source to shape the proposal, preserve its important details, and build the proposal content for this workspace.</p>
            <div style={{display:"flex",alignItems:"center",gap:10,marginTop:28,fontSize:11,color:"#aaa99f"}}><Sparkles size={15} color="#D4FF33"/> Private · Unlisted · Password protected</div>
          </div>
          <p style={{fontSize:10,color:"#77776f",marginTop:30}}>Digitally Analytical <span style={{color:"#D4FF33"}}>©</span> Proposal Studio</p>
        </section>
      )}
    </main>
  );
}
