import { useState, useEffect, useRef, useCallback, useMemo } from "react";

const NAME = "Apoorva";

const SLIDES = [
  { emoji:"🌸", colors:["#FFD6E7","#FFB7D5"], photo: "/photos/1.jpeg", caption:`The moment I first saw you, ${NAME}...` },
  { emoji:"💫", colors:["#E8D5FF","#D4B5FF"], photo: "/photos/2.jpeg", caption:"Something in me just knew." },
  { emoji:"🌹", colors:["#FFB7C5","#FF8FAB"], photo: "/photos/3.jpeg", caption:"Your laugh became my favorite sound." },
  { emoji:"✨", colors:["#FFF0B5","#FFE57A"], photo: "/photos/4.jpeg", caption:"Your presence — my favorite place." },
  { emoji:"💕", colors:["#B5E8FF","#8FD4FF"], photo: "/photos/5.jpeg", caption:`Every day is sweeter because of you, ${NAME}.` },
  { emoji:"🦋", colors:["#B5FFE0","#8FFFC8"], photo: "/photos/6.jpeg", caption:"You make the ordinary feel magical." },
  { emoji:"🌷", colors:["#FFD4B5","#FFBA8E"], photo: "/photos/8.jpeg", caption:"I find myself smiling just thinking of you." },
  { emoji:"💖", colors:["#FFB7E8","#FF8FD4"], photo: "/photos/1.jpeg", caption:`And so today, I want to ask you something...` },
];

const NO_MSGS = [
  `Please ${NAME}? 🥺`,
  "That can't be right 😭",
  "Wrong button!! 😂",
  `Come on ${NAME}... 🥹`,
  "Your heart says YES 💗",
  "Try the other one! 🙈",
  "I won't give up 💝",
  "Nope, not accepting that 😤",
];

const PETALS = Array.from({length:22},(_,i)=>({
  id:i, left:`${Math.random()*100}%`,
  delay:`${Math.random()*10}s`,
  duration:`${14+Math.random()*12}s`,
  size:`${10+Math.random()*18}px`,
  rot: Math.random()*360,
  emoji: Math.random()>0.5 ? "🌸" : "💗",
  opacity: 0.12+Math.random()*0.22,
}));

function FloatingPetals() {
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
      {PETALS.map(p=>(
        <div key={p.id} style={{
          position:"absolute",bottom:"-60px",left:p.left,
          fontSize:p.size,opacity:p.opacity,
          animation:`petalFloat ${p.duration} ${p.delay} infinite linear`,
          transform:`rotate(${p.rot}deg)`,
        }}>{p.emoji}</div>
      ))}
    </div>
  );
}

function StarField() {
  const stars = useMemo(()=>Array.from({length:30},(_,i)=>({
    id:i,
    left:`${Math.random()*100}%`,
    top:`${Math.random()*100}%`,
    size:`${2+Math.random()*3}px`,
    delay:`${Math.random()*4}s`,
    dur:`${2+Math.random()*3}s`,
  })),[]);
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0}}>
      {stars.map(s=>(
        <div key={s.id} style={{
          position:"absolute",left:s.left,top:s.top,
          width:s.size,height:s.size,borderRadius:"50%",
          background:"#FFB7C5",
          animation:`twinkle ${s.dur} ${s.delay} infinite ease-in-out`,
        }}/>
      ))}
    </div>
  );
}

function ConfettiPiece({x,color,delay,size,shape}) {
  return (
    <div style={{
      position:"fixed",top:"-20px",left:`${x}%`,width:size,height:size,
      background:color,
      borderRadius:shape==="circle"?"50%":shape==="diamond"?"0":"2px",
      transform:shape==="diamond"?"rotate(45deg)":"none",
      animation:`confettiFall ${2+Math.random()*2}s ${delay}s linear infinite`,
      zIndex:200,pointerEvents:"none",
    }}/>
  );
}

function Confetti() {
  const COLORS=["#FF8FAB","#FFB347","#B5DEFF","#D4B5FF","#FFD700","#FF69B4","#98FB98"];
  const SHAPES=["circle","square","diamond"];
  const pieces = useMemo(()=>Array.from({length:80},(_,i)=>({
    id:i,x:Math.random()*100,
    color:COLORS[Math.floor(Math.random()*COLORS.length)],
    delay:Math.random()*2.5,
    size:`${5+Math.random()*9}px`,
    shape:SHAPES[Math.floor(Math.random()*SHAPES.length)],
  })),[]);
  return <>{pieces.map(p=><ConfettiPiece key={p.id} {...p}/>)}</>;
}

function HeartRain() {
  const pieces = useMemo(()=>Array.from({length:35},(_,i)=>({
    id:i,x:Math.random()*100,delay:Math.random()*3.5,
    size:`${14+Math.random()*18}px`,
    emoji:["💖","💗","💕","💝"][Math.floor(Math.random()*4)],
  })),[]);
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:199}}>
      {pieces.map(p=>(
        <div key={p.id} style={{
          position:"absolute",top:"-40px",left:`${p.x}%`,
          fontSize:p.size,animation:`heartRain ${1.8+Math.random()*2}s ${p.delay}s linear infinite`,
        }}>{p.emoji}</div>
      ))}
    </div>
  );
}

function useTypewriter(text, speed=35, active=false) {
  const [display, setDisplay] = useState("");
  useEffect(()=>{
    if(!active){setDisplay("");return;}
    setDisplay("");
    let i=0;
    const t=setInterval(()=>{
      i++;
      setDisplay(text.slice(0,i));
      if(i>=text.length)clearInterval(t);
    },speed);
    return ()=>clearInterval(t);
  },[text,speed,active]);
  return display;
}

function ProgressDots({total,current}) {
  return (
    <div style={{display:"flex",gap:"8px",justifyContent:"center",marginTop:"20px"}}>
      {Array.from({length:total},(_,i)=>(
        <div key={i} style={{
          width: i===current?"20px":"8px",
          height:"8px",borderRadius:"4px",
          background: i===current?"#FF69B4":"#FFB7C5",
          transition:"all 0.4s ease",
        }}/>
      ))}
    </div>
  );
}

function NameTag() {
  return (
    <div style={{
      display:"inline-block",
      background:"linear-gradient(135deg,#FF69B4,#FF8FAB,#FFB7C5)",
      WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
      fontStyle:"italic",fontWeight:700,
    }}>{NAME}</div>
  );
}

export default function Proposal() {
  const [phase,setPhase]=useState("welcome");
  const [photoIdx,setPhotoIdx]=useState(0);
  const [photoFade,setPhotoFade]=useState(true);
  const [msgActive,setMsgActive]=useState(false);
  const [noPos,setNoPos]=useState({x:0,y:0});
  const [noMsgIdx,setNoMsgIdx]=useState(0);
  const [noPresses,setNoPresses]=useState(0);
  const [answered,setAnswered]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [yesSize,setYesSize]=useState(1);
  const audioRef=useRef(null);
  const celebrateAudioRef=useRef(null);

  const MSG=`${NAME}...\n\nYou came into my life unexpectedly, but somehow became one of my favorite parts of it.\n\nYour smile makes my day better. Your laugh is the sound I want to hear forever. Your presence makes everything feel warmer and brighter.\n\nEvery moment I've spent with you has been a gift I didn't know I needed.\n\nAnd today, I want to ask you something very important...`;

  const typeText=useTypewriter(MSG,36,msgActive);

  const goTo=useCallback((next)=>{
    setTimeout(()=>setPhase(next),300);
  },[]);

  const handleStart=()=>{
    if(audioRef.current){audioRef.current.play().catch(()=>{});setPlaying(true);}
    goTo("gallery");
  };

  useEffect(()=>{
    if(phase!=="gallery")return;
    const t=setInterval(()=>{
      setPhotoFade(false);
      setTimeout(()=>{setPhotoIdx(i=>(i+1)%SLIDES.length);setPhotoFade(true);},650);
    },3500);
    return ()=>clearInterval(t);
  },[phase]);

  useEffect(()=>{
    if(phase==="message")setTimeout(()=>setMsgActive(true),700);
  },[phase]);

  const evadeNo=()=>{
    setNoPresses(p=>p+1);
    setNoMsgIdx(c=>(c+1)%NO_MSGS.length);
    setYesSize(s=>Math.min(s+0.08,1.6));
    const mag=120+noPresses*20;
    const angle=Math.random()*Math.PI*2;
    setNoPos({x:Math.cos(angle)*mag,y:Math.sin(angle)*mag});
  };

  const handleYes=()=>{
    setAnswered(true);
    if(audioRef.current)audioRef.current.volume=0.15;
    if(celebrateAudioRef.current) {
      celebrateAudioRef.current.volume=1.0;
      celebrateAudioRef.current.currentTime=0;
      celebrateAudioRef.current.play().catch(()=>{});
    }
  };

  const handleCelebrateEnded=()=>{
    if(!audioRef.current) return;
    let vol = 0.15;
    const interval = setInterval(()=>{
      vol += 0.03;
      if(vol >= 0.45) {
        audioRef.current.volume = 0.45;
        clearInterval(interval);
      } else {
        audioRef.current.volume = vol;
      }
    }, 150);
  };

  const toggleMusic=()=>{
    if(!audioRef.current)return;
    if(playing){audioRef.current.pause();setPlaying(false);}
    else{audioRef.current.play().catch(()=>{});setPlaying(true);}
  };

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#FFF0F8 0%,#FFF8FC 35%,#F8F0FF 70%,#FFF0F5 100%)",fontFamily:"'Cormorant Garamond',Georgia,serif",position:"relative",overflow:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Nunito:wght@300;400;600;700&display=swap');
        @keyframes petalFloat {
          0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.85; }
          90% { opacity: 0.85; }
          100% { transform: translate3d(0, -115vh, 0) rotate(270deg); opacity: 0; }
        }
        @keyframes twinkle{0%,100%{opacity:0.25}50%{opacity:0.75}}
        @keyframes fadeUp{from{opacity:0;transform:translate3d(0,18px,0)}to{opacity:1;transform:translate3d(0,0,0)}}
        @keyframes confettiFall{0%{transform:translate3d(0,0,0) rotate(0deg)}100%{transform:translate3d(0,115vh,0) rotate(720deg)}}
        @keyframes heartRain{0%{transform:translate3d(0,0,0) rotate(-10deg)}100%{transform:translate3d(0,115vh,0) rotate(10deg)}}
        @keyframes nameGlow{0%,100%{text-shadow:0 0 20px rgba(255,105,180,0.35),0 0 40px rgba(255,183,197,0.2)}50%{text-shadow:0 0 35px rgba(255,105,180,0.65),0 0 70px rgba(255,183,197,0.45)}}
        @keyframes softPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
        @keyframes zoomBreath{0%{transform:scale(1)}100%{transform:scale(1.06)}}
        @keyframes slideIn{from{opacity:0;transform:translate3d(-15px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}
        @keyframes gentleHeartBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
        @keyframes sparkle{0%,100%{opacity:0;transform:scale(0)}50%{opacity:0.85;transform:scale(1)}}
        .page{animation:fadeUp 1.2s cubic-bezier(0.16,1,0.3,1) forwards;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 24px;position:relative;z-index:1;text-align:center;}
        .card{background:rgba(255,255,255,0.72);backdrop-filter:blur(16px);border-radius:28px;border:1px solid rgba(255,182,193,0.35);box-shadow:0 8px 40px rgba(255,105,180,0.1),0 2px 8px rgba(255,105,180,0.06);}
        .btn-yes{background:linear-gradient(135deg,#FF8FAB 0%,#FF69B4 50%,#E91E8C 100%);color:#fff;border:none;border-radius:60px;font-family:'Nunito',sans-serif;font-weight:700;cursor:pointer;letter-spacing:0.5px;box-shadow:0 6px 24px rgba(255,105,180,0.45),0 2px 8px rgba(255,105,180,0.2);transition:all 0.25s cubic-bezier(0.34,1.56,0.64,1);}
        .btn-yes:hover{transform:translateY(-3px) scale(1.06);box-shadow:0 12px 36px rgba(255,105,180,0.55);}
        .btn-no{background:rgba(255,255,255,0.6);color:#D4527A;border:1.5px solid #FFB7C5;border-radius:60px;font-family:'Nunito',sans-serif;font-weight:600;cursor:pointer;backdrop-filter:blur(8px);}
        .music-pill{position:fixed;top:16px;right:16px;z-index:300;background:rgba(255,255,255,0.88);border:1px solid #FFD6E7;border-radius:60px;padding:8px 20px;font-size:12px;font-family:'Nunito',sans-serif;cursor:pointer;backdrop-filter:blur(12px);color:#D4527A;font-weight:700;letter-spacing:0.5px;transition:all 0.2s;}
        .music-pill:hover{background:#FFF0F5;transform:scale(1.04);}
      `}</style>

      <audio ref={audioRef} loop preload="auto">
        <source src="/romantic.mp3" type="audio/mpeg"/>
      </audio>
      <audio ref={celebrateAudioRef} preload="auto" onEnded={handleCelebrateEnded}>
        <source src="/cheer.mp3" type="audio/mpeg"/>
      </audio>

      <FloatingPetals/>
      <StarField/>

      {phase!=="welcome"&&(
        <button className="music-pill" onClick={toggleMusic}>
          {playing?"🎵 Playing":"🔇 Paused"}
        </button>
      )}

      {/* ── WELCOME ── */}
      {phase==="welcome"&&(
        <div className="page">
          <div style={{marginBottom:"8px",animation:"gentleHeartBeat 2.5s ease-in-out infinite",fontSize:"clamp(56px,14vw,96px)"}}>💗</div>

          <div style={{marginBottom:"8px",fontSize:"clamp(13px,3vw,16px)",color:"#E8A0C0",fontFamily:"'Nunito',sans-serif",letterSpacing:"3px",textTransform:"uppercase",fontWeight:600}}>
            A message for
          </div>

          <h1 style={{
            fontSize:"clamp(52px,14vw,100px)",fontWeight:700,
            background:"linear-gradient(135deg,#FF69B4,#C2185B,#FF8FAB,#E91E8C)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            margin:"0 0 8px",letterSpacing:"-2px",
            animation:"nameGlow 3s ease infinite",fontStyle:"italic",lineHeight:1.1,
          }}>{NAME}</h1>

          <div style={{fontSize:"clamp(18px,4vw,26px)",color:"#C2185B",fontFamily:"'Nunito',sans-serif",fontWeight:300,letterSpacing:"1px",marginBottom:"48px",opacity:0.85}}>
            I made something special, just for you ✨
          </div>

          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"16px"}}>
            <button className="btn-yes" onClick={handleStart} style={{fontSize:"clamp(17px,4vw,22px)",padding:"clamp(14px,3vw,18px) clamp(40px,8vw,64px)"}}>
              Open it 💌
            </button>
            <div style={{fontSize:"12px",color:"#E8AFCA",fontFamily:"'Nunito',sans-serif",letterSpacing:"1px"}}>
              🎵 soft music will play
            </div>
          </div>

          {/* decorative stars */}
          {["⭐","✨","🌟","💫"].map((s,i)=>(
            <div key={i} style={{position:"absolute",fontSize:"clamp(18px,4vw,28px)",
              top:`${15+i*20}%`,left:i%2===0?"5%":"88%",
              animation:`sparkle ${2+i*0.5}s ${i*0.4}s ease-in-out infinite`,
              opacity:0.4,
            }}>{s}</div>
          ))}
        </div>
      )}

      {/* ── GALLERY ── */}
      {phase==="gallery"&&(
        <div className="page">
          <div style={{marginBottom:"36px",fontSize:"clamp(11px,2.5vw,14px)",color:"#E8AFCA",fontFamily:"'Nunito',sans-serif",letterSpacing:"3px",textTransform:"uppercase",fontWeight:600}}>
            just you 🌸
          </div>

          {/* Main photo card */}
          <div style={{
            width:"min(340px,88vw)",height:"min(380px,75vw)",
            borderRadius:"28px",overflow:"hidden",position:"relative",
            boxShadow:"0 20px 60px rgba(255,105,180,0.22),0 4px 16px rgba(255,105,180,0.12)",
            transition:"opacity 0.65s ease",opacity:photoFade?1:0,
          }}>
            {/* Background gradient fallback */}
            <div style={{
              position:"absolute",inset:0,
              background:`linear-gradient(145deg,${SLIDES[photoIdx].colors[0]},${SLIDES[photoIdx].colors[1]})`,
              transition:"background 0.65s ease",
              zIndex: 0
            }}/>
            
            {/* Main Slide Image */}
            {SLIDES[photoIdx].photo && (
              <img
                src={SLIDES[photoIdx].photo}
                alt={SLIDES[photoIdx].caption}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  zIndex: 1,
                  animation: "zoomBreath 6s ease-in-out infinite alternate",
                }}
              />
            )}

            {/* Overlay contents */}
            <div style={{
              position:"absolute",
              inset:0,
              display:"flex",
              flexDirection:"column",
              justifyContent:"flex-end",
              zIndex: 2,
            }}>

              {/* Caption Container with gradient overlay for text readability */}
              <div style={{
                padding:"60px 24px 28px",
                background:"linear-gradient(to top, rgba(120,20,60,0.85) 0%, rgba(120,20,60,0.4) 60%, transparent 100%)",
                color:"#fff",
                fontStyle:"italic",
                fontSize:"clamp(15px,3.8vw,19px)",
                fontFamily:"'Cormorant Garamond',serif",
                fontWeight:600,
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                lineHeight: 1.4,
              }}>
                "{SLIDES[photoIdx].caption}"
              </div>
            </div>
          </div>

          <ProgressDots total={SLIDES.length} current={photoIdx}/>

          <button className="btn-yes" onClick={()=>goTo("message")} style={{marginTop:"36px",fontSize:"clamp(15px,3.5vw,18px)",padding:"14px 44px"}}>
            Read my heart 💌
          </button>
        </div>
      )}

      {/* ── MESSAGE ── */}
      {phase==="message"&&(
        <div className="page">
          <div style={{fontSize:"clamp(40px,10vw,64px)",marginBottom:"20px",animation:"softPulse 2s ease infinite"}}>💌</div>
          <div style={{marginBottom:"6px",fontSize:"clamp(11px,2.5vw,13px)",color:"#E8AFCA",fontFamily:"'Nunito',sans-serif",letterSpacing:"3px",textTransform:"uppercase",fontWeight:600}}>
            from my heart
          </div>
          <h2 style={{fontSize:"clamp(20px,5vw,32px)",color:"#C2185B",margin:"0 0 28px",fontStyle:"italic"}}>
            A letter for <NameTag/>
          </h2>

          <div className="card" style={{maxWidth:"580px",width:"100%",padding:"clamp(24px,5vw,48px)"}}>
            <p style={{fontSize:"clamp(15px,3.5vw,20px)",lineHeight:2,color:"#6B2A48",fontFamily:"'Nunito',sans-serif",fontWeight:300,margin:0,whiteSpace:"pre-line",textAlign:"left",minHeight:"200px"}}>
              {typeText}
              <span style={{display:"inline-block",animation:"softPulse 0.7s infinite",color:"#FF69B4"}}>▌</span>
            </p>
          </div>

          {typeText.length>=MSG.length&&(
            <div style={{animation:"fadeUp 0.9s ease forwards",marginTop:"36px",display:"flex",flexDirection:"column",alignItems:"center",gap:"12px"}}>
              <div style={{fontSize:"clamp(11px,2.5vw,13px)",color:"#E8AFCA",fontFamily:"'Nunito',sans-serif",letterSpacing:"2px"}}>
                are you ready?
              </div>
              <button className="btn-yes" onClick={()=>goTo("proposal")} style={{fontSize:"clamp(16px,4vw,20px)",padding:"16px 52px"}}>
                I'm ready 💗
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── PROPOSAL ── */}
      {phase==="proposal"&&!answered&&(
        <div className="page">
          {/* Floating sparkles */}
          {["✨","💫","⭐","✨"].map((s,i)=>(
            <div key={i} style={{position:"absolute",fontSize:"clamp(16px,4vw,24px)",
              top:`${10+i*22}%`,left:i%2===0?"4%":"87%",
              animation:`sparkle ${1.5+i*0.4}s ${i*0.3}s ease-in-out infinite`,
            }}>{s}</div>
          ))}

          <div style={{fontSize:"clamp(80px,20vw,140px)",animation:"gentleHeartBeat 2s ease-in-out infinite",marginBottom:"16px",filter:"drop-shadow(0 8px 24px rgba(255,105,180,0.4))"}}>
            💗
          </div>

          <div style={{marginBottom:"8px",fontSize:"clamp(11px,2.5vw,14px)",color:"#E8AFCA",fontFamily:"'Nunito',sans-serif",letterSpacing:"3px",textTransform:"uppercase",fontWeight:600}}>
            the big question
          </div>

          <h2 style={{
            fontSize:"clamp(26px,6.5vw,58px)",fontWeight:700,
            background:"linear-gradient(135deg,#C2185B,#FF69B4,#E91E8C)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            margin:"0 0 6px",fontStyle:"italic",lineHeight:1.2,
            animation:"nameGlow 2.5s ease infinite",
          }}>
            Will You Be My Girlfriend,
          </h2>
          <h2 style={{
            fontSize:"clamp(32px,8vw,72px)",fontWeight:700,
            background:"linear-gradient(135deg,#FF69B4,#C2185B,#FF8FAB)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            margin:"0 0 40px",fontStyle:"italic",
            animation:"nameGlow 2s ease infinite",
          }}>
            <NameTag/>? ❤️
          </h2>

          {/* Buttons */}
          <div style={{position:"relative",minHeight:"120px",width:"100%",display:"flex",justifyContent:"center",alignItems:"center",gap:"24px",flexWrap:"wrap"}}>
            <button
              className="btn-yes"
              onClick={handleYes}
              style={{
                fontSize:`clamp(${16*yesSize}px,${4*yesSize}vw,${22*yesSize}px)`,
                padding:`${14*yesSize}px ${48*yesSize}px`,
                animation:`softPulse ${2/yesSize}s ease infinite`,
                transition:"all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
              }}
            >
              YES 💖
            </button>

            <button
              className="btn-no"
              onMouseEnter={evadeNo}
              onClick={evadeNo}
              style={{
                fontSize:"clamp(14px,3.5vw,18px)",padding:"14px 32px",
                transform:`translate(${noPos.x}px,${noPos.y}px)`,
                transition:"transform 0.6s cubic-bezier(0.25,1,0.5,1)",
                position:"relative",zIndex:10,userSelect:"none",
                opacity:Math.max(0.3,1-noPresses*0.07),
              }}
            >
              NO 🙈
            </button>
          </div>

          {noPresses>0&&(
            <div style={{marginTop:"20px",animation:"slideIn 0.4s ease forwards"}}>
              <div style={{
                background:"rgba(255,255,255,0.7)",backdropFilter:"blur(8px)",
                border:"1px solid #FFD6E7",borderRadius:"20px",
                padding:"12px 28px",display:"inline-block",
              }}>
                <p style={{margin:0,fontSize:"clamp(14px,3.5vw,18px)",color:"#E8527A",fontFamily:"'Nunito',sans-serif",fontWeight:600}}>
                  {NO_MSGS[noMsgIdx]}
                </p>
              </div>
              {noPresses>=3&&(
                <p style={{fontSize:"12px",color:"#E8AFCA",fontFamily:"'Nunito',sans-serif",marginTop:"8px"}}>
                  (the YES button is getting bigger 👀)
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ── YES / CELEBRATION ── */}
      {phase==="proposal"&&answered&&(
        <>
          <Confetti/>
          <HeartRain/>
          <div className="page" style={{zIndex:10}}>
            <div style={{fontSize:"clamp(80px,20vw,130px)",animation:"gentleHeartBeat 1.6s ease-in-out infinite",marginBottom:"16px",filter:"drop-shadow(0 8px 32px rgba(255,105,180,0.5))"}}>
              💖
            </div>

            <div style={{marginBottom:"8px",fontSize:"clamp(11px,2.5vw,14px)",color:"#E8AFCA",fontFamily:"'Nunito',sans-serif",letterSpacing:"3px",textTransform:"uppercase",fontWeight:600}}>
              she said yes!! 🎉
            </div>

            <h2 style={{
              fontSize:"clamp(24px,6vw,54px)",fontWeight:700,
              background:"linear-gradient(135deg,#C2185B,#FF69B4,#E91E8C)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              margin:"0 0 8px",fontStyle:"italic",lineHeight:1.3,
              animation:"nameGlow 2s ease infinite",
            }}>
              You just made me the happiest person alive,
            </h2>
            <h2 style={{
              fontSize:"clamp(32px,8vw,70px)",fontWeight:700,
              background:"linear-gradient(135deg,#FF69B4,#C2185B)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              margin:"0 0 32px",fontStyle:"italic",
              animation:"nameGlow 1.8s ease infinite",
            }}>
              <NameTag/> ❤️
            </h2>

            <div className="card" style={{maxWidth:"500px",width:"100%",padding:"clamp(24px,5vw,44px)",marginBottom:"28px"}}>
              <p style={{fontSize:"clamp(16px,3.5vw,21px)",color:"#6B2A48",fontFamily:"'Nunito',sans-serif",fontWeight:300,lineHeight:1.9,margin:"0 0 16px",fontStyle:"italic"}}>
                "I can't wait to write every chapter of this story with you. To laugh with you, grow with you, and be there for you — every single day."
              </p>
              <p style={{fontSize:"clamp(14px,3vw,17px)",color:"#C2185B",fontFamily:"'Nunito',sans-serif",fontWeight:600,margin:0}}>
                This is just the beginning 🌸
              </p>
            </div>

            <div style={{fontSize:"clamp(24px,6vw,40px)",letterSpacing:"8px",animation:"softPulse 1.5s ease infinite"}}>
              💗 💕 💖 💗 💕
            </div>
          </div>
        </>
      )}
    </div>
  );
}
