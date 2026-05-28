
import { useState, useEffect, useRef, useCallback } from "react";

/* ════════════════════════════════════════════════════════════════
   MINDBRIDGE PREMIUM v4  ·  GPH Community Ltd
   info@gphcommunity.com
   
   Full Mental Health OS · App Store / Play Store Ready
   Light + Dark Mode · Voice AI · Health Tracker · Blog
   Admin Panel · Assessments · Community · Calculators
════════════════════════════════════════════════════════════════ */

// ─── THEME SYSTEM ──────────────────────────────────────────────
const THEMES = {
  forest: {
    primary:"#2d5a3d", primaryD:"#1e3d29", primaryL:"#4a7c5c",
    accent:"#c4734a",  accentL:"#f0d9cc",
    gold:"#b8860b",    goldL:"#f5e8c4",
    bg:"#faf8f5",      bg2:"#f2ede5",     bg3:"#e8e0d4",
    card:"#ffffff",    border:"#e0d8cc",
    ink:"#1c1a17",     inkMid:"#4a4440",  inkLight:"#7a716a", inkFaint:"#b0a89e",
    sage:"#7c9a7e",    sageL:"#dceadd",
    shadow:"rgba(44,36,28,0.10)",
  },
  ocean: {
    primary:"#1a5276", primaryD:"#0e3a56", primaryL:"#2980b9",
    accent:"#e67e22",  accentL:"#fdebd0",
    gold:"#f39c12",    goldL:"#fef9e7",
    bg:"#f4f8fb",      bg2:"#e8f1f8",     bg3:"#d1e4f0",
    card:"#ffffff",    border:"#c8daea",
    ink:"#1a2332",     inkMid:"#3d5066",  inkLight:"#7a90a8", inkFaint:"#aabccc",
    sage:"#76a5c0",    sageL:"#d8ebf5",
    shadow:"rgba(26,42,56,0.10)",
  },
  rose: {
    primary:"#8b3a52", primaryD:"#5e2538", primaryL:"#b05070",
    accent:"#d4a017",  accentL:"#fdf3d0",
    gold:"#c8860a",    goldL:"#fef3e0",
    bg:"#fdf5f7",      bg2:"#f5e8ed",     bg3:"#ecd5dd",
    card:"#ffffff",    border:"#e8d0da",
    ink:"#2a1a20",     inkMid:"#5a3a46",  inkLight:"#8a6a72", inkFaint:"#baa0a8",
    sage:"#c08898",    sageL:"#f0dde4",
    shadow:"rgba(44,26,32,0.10)",
  },
};

const DARK_OVERLAY = {
  bg:"#0f1117",      bg2:"#161b24",     bg3:"#1e2535",
  card:"#1a2030",    border:"#2a3347",
  ink:"#f0ede8",     inkMid:"#b8b0a8",  inkLight:"#7a7570", inkFaint:"#4a4540",
};

// ─── QR INDEX STORE ─────────────────────────────────────────────
let _qr=[];
const storeQR=(arr,set)=>{_qr=arr;set(arr.map((t,i)=>({i,t})));};
const getQR=(i)=>_qr[i]??"";

// ─── CRISIS KW ──────────────────────────────────────────────────
const CRISIS=["kill myself","end my life","want to die","suicide","suicidal","overdose","hurt myself","self harm","not worth living","better off dead","can't go on","end it all"];

// ─── DATA ────────────────────────────────────────────────────────
const PERSONAS=[
  {id:"aria",  name:"Aria",     role:"AI Companion",    avatar:"🌿",color:"#2d5a3d"},
  {id:"maya",  name:"Dr. Maya", role:"Therapist",       avatar:"🌸",color:"#8b3a52"},
  {id:"sol",   name:"Sol",      role:"Wellness Coach",  avatar:"☀️",color:"#c4734a"},
  {id:"luna",  name:"Luna",     role:"Sleep Guide",     avatar:"🌙",color:"#5c6ea0"},
  {id:"river", name:"River",    role:"ADHD Specialist", avatar:"🌊",color:"#4a7c5c"},
];

const MOODS_DATA=[
  {score:1,label:"Awful",     emoji:"😭",color:"#e74c3c"},
  {score:2,label:"Bad",       emoji:"😢",color:"#e67e22"},
  {score:3,label:"Low",       emoji:"😔",color:"#f39c12"},
  {score:4,label:"Meh",       emoji:"😕",color:"#f1c40f"},
  {score:5,label:"Okay",      emoji:"😐",color:"#95a5a6"},
  {score:6,label:"Fine",      emoji:"🙂",color:"#27ae60"},
  {score:7,label:"Good",      emoji:"😊",color:"#2ecc71"},
  {score:8,label:"Great",     emoji:"😁",color:"#1abc9c"},
  {score:9,label:"Wonderful", emoji:"🥰",color:"#3498db"},
  {score:10,label:"Amazing",  emoji:"🌟",color:"#9b59b6"},
];

const ACTIVITIES=[
  ["😴","Sleep"],["🚶","Walk"],["🏃","Run"],["🧘","Meditate"],["📚","Read"],
  ["🎵","Music"],["🍎","Healthy eat"],["💧","Hydrated"],["👥","Socialised"],
  ["🌳","Nature"],["💪","Exercise"],["🎨","Creative"],["📝","Journal"],["🛁","Self-care"],
  ["🌬️","Breathe"],["☕","Coffee"],["🍵","Tea"],["📱","Screen time"],["💤","Nap"],
  ["🤝","Connected"],["📊","Productive"],["🎮","Gaming"],["🌅","Sunrise"],["🌙","Wind down"],
];

const SAMPLE_WEEK=[
  {day:"Mon",date:"19",mood:6,stress:6,sleep:6.5,steps:7200,hr:68,activities:["🚶","📚"]},
  {day:"Tue",date:"20",mood:4,stress:8,sleep:5.0,steps:3100,hr:74,activities:["📱","☕"]},
  {day:"Wed",date:"21",mood:7,stress:5,sleep:7.5,steps:9400,hr:66,activities:["🏃","🧘"]},
  {day:"Thu",date:"22",mood:8,stress:3,sleep:8.0,steps:11200,hr:65,activities:["🌳","💪"]},
  {day:"Fri",date:"23",mood:6,stress:6,sleep:6.0,steps:6800,hr:70,activities:["👥","🎵"]},
  {day:"Sat",date:"24",mood:9,stress:2,sleep:9.0,steps:8500,hr:63,activities:["🌅","🧘","🌳"]},
  {day:"Sun",date:"25",mood:7,stress:4,sleep:8.0,steps:5600,hr:67,activities:["📚","🛁","🍵"]},
];

const BLOG_POSTS=[
  {id:1,cat:"Anxiety",title:"Why Your Body Feels Anxious Even When Your Mind Says You're Fine",author:"Dr. Sarah Chen",role:"Clinical Psychologist",date:"22 May 2025",read:"6 min",icon:"🌀",excerpt:"The nervous system remembers what the mind tries to forget. Understanding the body-mind connection in anxiety can unlock a new path to healing.",tags:["anxiety","body","healing"],content:`Anxiety is one of the most misunderstood experiences in mental health. Many people describe feeling physically uneasy — tight chest, shallow breath, a knot in the stomach — even when they can logically tell themselves everything is fine.\n\nThis is because anxiety doesn't live primarily in your thoughts. It lives in your body.\n\n**The Polyvagal Perspective**\n\nDr. Stephen Porges' polyvagal theory explains that our nervous system has three states: safe and social, fight-or-flight, and freeze. When we experience chronic stress or past trauma, our nervous system can get stuck in survival mode — even when the threat has long passed.\n\nThis explains why simply "thinking positive" rarely resolves anxiety. The body needs to be convinced of safety through felt experience, not just thoughts.\n\n**What You Can Do**\n\nThe most effective interventions for body-based anxiety work through the nervous system directly. Slow, extended exhales activate the vagus nerve and genuinely shift your physiology toward calm. This is the science behind box breathing.\n\nGrounding techniques bring your attention into the present-moment body, which is almost always safe, even when your mind projects danger forward.\n\n**A Gentle Reminder**\n\nYour anxiety is not a character flaw. It is your nervous system doing its job — perhaps too well. With patience and the right support, it can learn to rest.`},
  {id:2,cat:"Burnout",title:"The Quiet Exhaustion: Recognising Burnout Before It Breaks You",author:"James Patel",role:"Wellbeing Consultant",date:"18 May 2025",read:"8 min",icon:"🕯",excerpt:"Burnout doesn't announce itself loudly. It creeps in through the small things — the joy draining out of work you once loved.",tags:["burnout","work","rest"],content:`Burnout is not simply being tired. It's a state of chronic depletion that affects your emotional, physical, and mental resources simultaneously.\n\n**The Warning Signs Most People Miss**\n\nMost people recognise the obvious signs — constant fatigue, dreading Mondays. But burnout often arrives quietly through subtler signals: losing interest in hobbies you once loved, a creeping sense that nothing quite matters.\n\n**Why Rest Doesn't Always Help**\n\nA common and frustrating experience: you take a week off and come back feeling exactly the same. This is because burnout is not solved by rest alone — it requires addressing the underlying conditions that created the depletion.\n\n**Recovery Is Possible**\n\nPeople do recover fully — but it typically takes longer than expected. You do not have to earn your rest. Rest is not a reward for sufficient productivity. It is a human need.`},
  {id:3,cat:"Sleep",title:"The Sleep-Mood Loop: Why Poor Sleep Makes Everything Feel Harder",author:"Luna Park",role:"Sleep Specialist",date:"14 May 2025",read:"5 min",icon:"🌙",excerpt:"Sleep and mental health are locked in a bidirectional relationship. Breaking the cycle begins with understanding it.",tags:["sleep","mood","wellbeing"],content:`There is perhaps no single intervention with a more reliable positive effect on mental health than improving sleep quality.\n\n**What Poor Sleep Actually Does**\n\nAfter even one night of poor sleep, emotional reactivity increases significantly. The amygdala becomes 60% more reactive to negative stimuli. Things feel worse, you have less capacity to cope.\n\n**The Circadian Rhythm Foundation**\n\nThe single most powerful thing you can do for sleep quality is maintain a consistent wake time — even on weekends. This anchors your circadian rhythm, making it easier to fall asleep and wake naturally.\n\n**What Actually Helps**\n\nBeyond consistent wake time: avoiding screens before bed, keeping your bedroom cool (around 18°C), and developing a wind-down routine that signals safety to your nervous system.`},
];

const ASSESSMENTS_FULL=[
  {id:"phq9",name:"Depression (PHQ-9)",cat:"Mood",icon:"🌧",free:true,q:["Little interest or pleasure in things","Feeling down, depressed, hopeless","Trouble sleeping or sleeping too much","Feeling tired or having little energy","Poor appetite or overeating","Feeling bad about yourself","Trouble concentrating","Moving slowly or being restless","Thoughts of being better off dead"],scale:["Not at all","Several days","More than half","Nearly every day"],max:27},
  {id:"gad7",name:"Anxiety (GAD-7)",cat:"Anxiety",icon:"🌀",free:true,q:["Feeling nervous or on edge","Not being able to stop worrying","Worrying too much about things","Trouble relaxing","Being too restless to sit still","Becoming easily annoyed","Feeling something awful might happen"],scale:["Not at all","Several days","More than half","Nearly every day"],max:21},
  {id:"burnout",name:"Work Burnout",cat:"Stress",icon:"🔥",free:true,q:["I feel emotionally drained by my work","I feel used up at end of workday","I feel burned out from my work","Working with people all day is a strain","I feel I'm working too hard on the job","Working directly with people puts too much stress on me"],scale:["Never","Rarely","Sometimes","Often","Always"],max:30},
  {id:"asrs",name:"Adult ADHD (ASRS)",cat:"ADHD",icon:"⚡",free:true,q:["Trouble wrapping up the final details of a project","Difficulty getting things in order","Trouble remembering appointments or obligations","Avoiding tasks requiring sustained mental effort","Fidgeting when sitting for long periods","Feeling overly active and driven"],scale:["Never","Rarely","Sometimes","Often","Very often"],max:30},
  {id:"pcl5",name:"PTSD Screening (PCL-5)",cat:"Trauma",icon:"💔",free:false,q:["Repeated disturbing memories","Repeated disturbing dreams","Suddenly feeling as if the event were happening again","Feeling very upset when reminded","Strong physical reactions to reminders","Avoiding memories or feelings","Avoiding external reminders","Trouble remembering important parts","Negative beliefs about yourself","Blaming yourself for what happened"],scale:["Not at all","A little bit","Moderately","Quite a bit","Extremely"],max:50},
  {id:"audit",name:"Alcohol Use (AUDIT)",cat:"Addiction",icon:"🍷",free:false,q:["How often do you have a drink?","How many drinks on a typical day?","How often do you have 6+ drinks?","Unable to stop once started","Failed to do what was expected","Needed a drink in the morning","Felt guilt or remorse","Couldn't remember the night before"],scale:["Never","Less than monthly","Monthly","Weekly","Daily or almost daily"],max:40},
  {id:"eat26",name:"Eating Disorder (EAT-26)",cat:"Eating",icon:"🍃",free:false,q:["Terrified of being overweight","I avoid eating when hungry","I find myself preoccupied with food","I have gone on eating binges","I cut my food into small pieces","I am aware of the calorie content of foods I eat","Avoid foods high in carbohydrates"],scale:["Always","Usually","Often","Sometimes","Rarely","Never"],max:26},
  {id:"bipolar",name:"Bipolar Screening (MDQ)",cat:"Mood",icon:"🔄",free:false,q:["Feeling so good or hyper that others thought you were not your normal self","Feeling so irritable that you shouted at people","Much more self-confident than usual","Getting much less sleep than usual and found you didn't miss it","Much more talkative or spoke much faster than usual","Thoughts raced through your head or couldn't slow your mind down","Easily distracted","Much more energy than usual"],scale:["Yes","No"],max:8},
  {id:"ocd",name:"OCD Screening (OCI-R)",cat:"OCD",icon:"🔁",free:false,q:["I have saved so many things that they get in the way","I check things more often than necessary","I get upset if objects are not arranged properly","I feel compelled to count while I am doing things","I find it difficult to touch an object when I know it has been touched","I find it difficult to control my own thoughts"],scale:["Not at all","A little","Moderately","A lot","Extremely"],max:30},
  {id:"spin",name:"Social Anxiety (SPIN)",cat:"Anxiety",icon:"👥",free:false,q:["I am afraid of people in authority","I am bothered by blushing in front of people","Parties and social events scare me","I avoid talking to people I don't know","Being criticised scares me a lot","Fear of embarrassment causes me to avoid social activities","Sweating in front of people causes me distress"],scale:["Not at all","A little","Somewhat","Very much","Extremely"],max:35},
  {id:"panic",name:"Panic Disorder",cat:"Anxiety",icon:"😰",free:false,q:["I had unexpected panic attacks","I was afraid of having more panic attacks","I avoided situations because of panic","Heart pounding or racing during panic","Shortness of breath during panic","Trembling or shaking during panic"],scale:["Not at all","Slightly","Moderately","Very","Extremely"],max:30},
  {id:"bpd",name:"Borderline Personality (BPD)",cat:"Personality",icon:"🌊",free:false,q:["My relationships are intense and unstable","My self-image is unstable","My emotions are intense and change rapidly","I am impulsive in ways that could be self-damaging","I have thoughts of harming myself","I feel empty most of the time","I have difficulty controlling my anger"],scale:["Not at all","A little","Moderately","Very","Extremely"],max:35},
];

const HABITS_DATA=[
  {id:1,name:"Morning meditation",emoji:"🧘",streak:12,target:7,color:"#2d5a3d",done:[1,1,1,1,1,1,1]},
  {id:2,name:"8 glasses of water",emoji:"💧",streak:5,target:7,color:"#1a5276",done:[1,1,0,1,1,1,0]},
  {id:3,name:"Evening journal",emoji:"📓",streak:19,target:7,color:"#8b3a52",done:[1,1,1,1,1,1,1]},
  {id:4,name:"30-minute walk",emoji:"🚶",streak:4,target:5,color:"#4a7c5c",done:[0,1,0,1,1,1,0]},
  {id:5,name:"Read before bed",emoji:"📚",streak:7,target:7,color:"#7c5c3a",done:[1,1,1,1,1,1,1]},
  {id:6,name:"No screens 1hr before bed",emoji:"📵",streak:3,target:7,color:"#5c3a8b",done:[0,0,0,1,1,1,0]},
];

const ACHIEVEMENTS=[
  {id:1,name:"First Step",icon:"👣",desc:"Completed your first check-in",earned:true},
  {id:2,name:"Week Warrior",icon:"🗓",desc:"7-day check-in streak",earned:true},
  {id:3,name:"Breath Master",icon:"🌬️",desc:"Completed 10 breathing sessions",earned:true},
  {id:4,name:"Deep Thinker",icon:"💭",desc:"Written 20 journal entries",earned:false},
  {id:5,name:"Sleep Champion",icon:"😴",desc:"8+ hours sleep for 5 nights",earned:false},
  {id:6,name:"Habit Hero",icon:"⭐",desc:"30-day habit streak",earned:false},
];

const ADMIN_USERS=[
  {id:1,name:"Sarah Ahmed",email:"sarah@example.com",plan:"premium",joined:"12 Jan 2025",lastSeen:"2h ago",moodAvg:7.2,crisis:false,status:"active"},
  {id:2,name:"James Patel",email:"james@example.com",plan:"free",joined:"3 Feb 2025",lastSeen:"1d ago",moodAvg:5.8,crisis:false,status:"active"},
  {id:3,name:"Emma Wilson",email:"emma@example.com",plan:"premium",joined:"28 Jan 2025",lastSeen:"30m ago",moodAvg:8.1,crisis:false,status:"active"},
  {id:4,name:"Chris Brown",email:"chris@example.com",plan:"free",joined:"1 Mar 2025",lastSeen:"3h ago",moodAvg:3.2,crisis:true,status:"flagged"},
  {id:5,name:"Priya Singh",email:"priya@example.com",plan:"premium",joined:"5 Apr 2025",lastSeen:"5m ago",moodAvg:6.9,crisis:false,status:"active"},
];

const COMMUNITY_POSTS=[
  {id:1,anon:"Gentle Willow",text:"Had my first panic-free week in months. The breathing exercises actually work. Sending love to everyone still in the middle of it. 💙",likes:24,time:"2h ago",type:"win"},
  {id:2,anon:"Quiet River",text:"Struggling with work stress today. Everything feels overwhelming. Anyone else feel like they're pretending to cope?",likes:18,time:"4h ago",type:"support"},
  {id:3,anon:"Morning Sun",text:"3 months of journaling. I can literally see how my thinking has changed. It's slow but it's real. Don't give up on the small habits.",likes:41,time:"6h ago",type:"insight"},
  {id:4,anon:"Steady Oak",text:"Reminder that a difficult day doesn't erase all your progress. You're still moving forward, even when it doesn't feel like it. 🌿",likes:67,time:"8h ago",type:"encouragement"},
];

// ─── ROOT ───────────────────────────────────────────────────────
export default function App(){
  const [view,setView]=useState("auth");
  const [user,setUser]=useState(null);
  const [plan,setPlan]=useState("premium");
  const [themeKey,setThemeKey]=useState("forest");
  const [darkMode,setDarkMode]=useState(false);
  const [tab,setTab]=useState("home");
  const [adminTab,setAdminTab]=useState("dashboard");

  const T=buildTheme(themeKey,darkMode);

  const auth=(u)=>{setUser(u);setView(u?.role==="admin"?"admin":"app");};
  const logout=()=>{setUser(null);setView("auth");setTab("home");};

  if(view==="auth") return <><Fonts/><AuthScreen T={T} onAuth={auth}/></>;
  if(view==="admin") return <><Fonts/><AdminPanel T={T} user={user} tab={adminTab} setTab={setAdminTab} onLogout={logout} onBack={()=>setView("app")}/></>;
  return <><Fonts/><AppShell T={T} user={user} plan={plan} setPlan={setPlan} tab={tab} setTab={setTab} onLogout={logout} onAdmin={()=>setView("admin")} themeKey={themeKey} setThemeKey={setThemeKey} darkMode={darkMode} setDarkMode={setDarkMode}/></>;
}

function buildTheme(key,dark){
  const base=THEMES[key]||THEMES.forest;
  if(!dark) return base;
  return {...base,...DARK_OVERLAY};
}

function Fonts(){
  return(
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400&family=Nunito:wght@300;400;500;600;700;800&display=swap');
      *{box-sizing:border-box;margin:0;padding:0;}
      html,body{height:100%;font-family:'Nunito',system-ui,sans-serif;-webkit-font-smoothing:antialiased;}
      ::-webkit-scrollbar{width:3px;height:3px;}
      ::-webkit-scrollbar-thumb{background:rgba(100,80,60,0.2);border-radius:2px;}
      textarea,input{font-family:'Nunito',system-ui,sans-serif;}
      @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
      @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      @keyframes scaleIn{from{opacity:0;transform:scale(0.93)}to{opacity:1;transform:scale(1)}}
      @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.45}}
      @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
      @keyframes ripple{0%{transform:scale(0.8);opacity:0.8}100%{transform:scale(2.8);opacity:0}}
      @keyframes vwave{0%,100%{height:6px}50%{height:26px}}
      @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      @keyframes shine{0%{background-position:-200% center}100%{background-position:200% center}}
      .aFadeUp{animation:fadeUp 0.45s ease both;}
      .aFadeIn{animation:fadeIn 0.35s ease both;}
      .aScaleIn{animation:scaleIn 0.35s cubic-bezier(0.175,0.885,0.32,1.275) both;}
    `}</style>
  );
}

// ─── AUTH ───────────────────────────────────────────────────────
function AuthScreen({T,onAuth}){
  const [mode,setMode]=useState("login");
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [loading,setLoading]=useState(false);
  const [err,setErr]=useState("");

  // Direct login — no required field validation blocking
  const quickLogin=(role)=>{
    if(role==="admin") onAuth({name:"Admin",email:"admin@gphcommunity.com",role:"admin",initials:"A"});
    else onAuth({name:"Demo User",email:"demo@gphcommunity.com",role:"user",initials:"D"});
  };

  const submit=(e)=>{
    e.preventDefault();
    setErr("");
    if(!email.trim()){setErr("Please enter your email");return;}
    setLoading(true);
    setTimeout(()=>{
      setLoading(false);
      if(email==="admin@gph.com"||email==="admin@gphcommunity.com"){
        onAuth({name:"Admin",email,role:"admin",initials:"A"});
      } else {
        onAuth({name:name||email.split("@")[0]||"User",email,role:"user",initials:(name||email||"U")[0].toUpperCase()});
      }
    },600);
  };

  const inp={
    width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:12,
    padding:"13px 16px",color:T.ink,fontSize:15,outline:"none",
    fontFamily:"'Nunito',sans-serif",marginBottom:12,transition:"border-color 0.2s",
  };

  return(
    <div style={{minHeight:"100vh",background:`linear-gradient(145deg,${T.sageL} 0%,${T.bg} 50%,${T.accentL} 100%)`,display:"flex",alignItems:"center",justifyContent:"center",padding:20,position:"relative",overflow:"hidden"}}>
      {/* Decorative blobs */}
      {[["-60px","-60px","300px",T.primary,"0.06"],["auto","auto","-40px","auto","200px",T.accent,"0.05"]].map((_,i)=>(
        <div key={i} style={{position:"fixed",top:i===0?"-60px":"auto",bottom:i===1?"-40px":"auto",left:i===0?"-60px":"auto",right:i===1?"-40px":"auto",width:i===0?"300px":"200px",height:i===0?"300px":"200px",borderRadius:"50%",background:`radial-gradient(circle,${i===0?T.primary:T.accent}18 0%,transparent 70%)`,pointerEvents:"none"}}/>
      ))}

      <div style={{width:"100%",maxWidth:400,position:"relative",zIndex:1}}>
        {/* Logo */}
        <div style={{textAlign:"center",marginBottom:28,animation:"fadeUp 0.5s ease"}}>
          <div style={{width:72,height:72,background:`linear-gradient(135deg,${T.primary},${T.primaryD})`,borderRadius:22,display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:14,boxShadow:`0 10px 32px ${T.primary}40`}}>
            <svg width={36} height={36} viewBox="0 0 48 48" fill="none">
              <path d="M24 4C24 4 9 17 9 27C9 37 24 45 24 45C24 45 39 37 39 27C39 17 24 4 24 4Z" fill="white" opacity={0.9}/>
              <path d="M17 22Q24 15 31 22" stroke="white" strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.6}/>
              <circle cx={24} cy={27} r={6} fill={T.primaryD} opacity={0.4}/>
            </svg>
          </div>
          <h1 style={{fontFamily:"'Fraunces',serif",fontSize:30,fontWeight:500,color:T.ink,lineHeight:1.15,marginBottom:4}}>Global Public Health</h1>
          <p style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.primary,letterSpacing:"1.5px",textTransform:"uppercase",fontWeight:700}}>Powered by GPH Community Ltd</p>
          <p style={{fontFamily:"'Fraunces',serif",fontSize:14,color:T.inkMid,marginTop:7,fontStyle:"italic"}}>Your mental wellness companion</p>
        </div>

        {/* Quick access buttons — always visible, no password needed */}
        <div style={{display:"flex",gap:8,marginBottom:16,animation:"fadeUp 0.5s 0.05s ease both"}}>
          <button onClick={()=>quickLogin("user")} style={{flex:1,background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:14,padding:"14px 10px",color:"white",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",boxShadow:`0 4px 16px ${T.primary}40`,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            <span style={{fontSize:22}}>🌿</span>
            Enter as User
          </button>
          <button onClick={()=>quickLogin("admin")} style={{flex:1,background:`linear-gradient(135deg,${T.accent},#a05030)`,border:"none",borderRadius:14,padding:"14px 10px",color:"white",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",boxShadow:`0 4px 16px ${T.accent}40`,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            <span style={{fontSize:22}}>⚙️</span>
            Admin Panel
          </button>
        </div>

        <div style={{background:T.card,borderRadius:24,padding:"22px 22px",boxShadow:`0 4px 32px ${T.shadow}`,border:`1px solid ${T.border}`,animation:"fadeUp 0.5s 0.1s ease both"}}>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:700,color:T.inkLight,textAlign:"center",marginBottom:14}}>— or sign in with email —</div>
          {/* Tabs */}
          <div style={{display:"flex",gap:0,background:T.bg2,borderRadius:12,padding:4,marginBottom:18}}>
            {["login","signup"].map(m=>(
              <button key={m} onClick={()=>{setMode(m);setErr("");}} style={{flex:1,padding:"8px",background:mode===m?T.card:"transparent",color:mode===m?T.ink:T.inkLight,border:"none",borderRadius:9,fontSize:13,fontWeight:mode===m?700:600,cursor:"pointer",fontFamily:"'Nunito',sans-serif",transition:"all 0.2s",boxShadow:mode===m?`0 2px 8px ${T.shadow}`:"none"}}>{m==="login"?"Sign In":"Create Account"}</button>
            ))}
          </div>

          <form onSubmit={submit}>
            {mode==="signup"&&<input style={inp} placeholder="Your full name" value={name} onChange={e=>setName(e.target.value)}/>}
            <input style={inp} type="email" placeholder="Email address" value={email} onChange={e=>{setEmail(e.target.value);setErr("");}}/>
            <input style={{...inp,marginBottom:err?8:16}} type="password" placeholder="Password (any)" value={pass} onChange={e=>setPass(e.target.value)}/>
            {err&&<div style={{fontSize:12,color:T.accent,marginBottom:12,fontFamily:"'Nunito',sans-serif",fontWeight:600}}>{err}</div>}
            <button style={{width:"100%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,color:"white",border:"none",borderRadius:12,padding:"13px",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:`0 4px 16px ${T.primary}40`,opacity:loading?0.8:1}} type="submit">
              {loading&&<div style={{width:16,height:16,border:"2px solid white",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>}
              {loading?"Signing in...":(mode==="login"?"Sign In →":"Create Account →")}
            </button>
          </form>

          {/* Social auth — always clickable, no form validation */}
          <div style={{display:"flex",gap:10,marginTop:10}}>
            <button onClick={()=>onAuth({name:"Amit",email:"amit@gphcommunity.com",role:"user",initials:"A"})} style={{flex:1,background:"#000",border:"none",borderRadius:11,padding:"10px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:7,transition:"all 0.2s"}}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              <span style={{fontSize:12,fontWeight:700,color:"white",fontFamily:"'Nunito',sans-serif"}}>Continue with Apple</span>
            </button>
            <button onClick={()=>onAuth({name:"Amit",email:"amit@gphcommunity.com",role:"user",initials:"A"})} style={{flex:1,background:T.bg2,border:`1px solid ${T.border}`,borderRadius:11,padding:"10px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:7,transition:"all 0.2s"}}>
              <svg width={16} height={16} viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              <span style={{fontSize:12,fontWeight:700,color:T.inkMid,fontFamily:"'Nunito',sans-serif"}}>Continue with Google</span>
            </button>
          </div>
        </div>

        <p style={{textAlign:"center",marginTop:14,fontSize:11,color:T.inkFaint,fontFamily:"'Nunito',sans-serif",lineHeight:1.8}}>GDPR Compliant · Not a medical service<br/>info@gphcommunity.com · Crisis: 116 123</p>
      </div>
    </div>
  );
}

// ─── APP SHELL ──────────────────────────────────────────────────
function AppShell({T,user,plan,setPlan,tab,setTab,onLogout,onAdmin,themeKey,setThemeKey,darkMode,setDarkMode}){
  const [crisisMode,setCrisisMode]=useState(false);
  const [showCrisis,setShowCrisis]=useState(false);
  const [showBreathe,setShowBreathe]=useState(false);
  const [activeAssessment,setActiveAssessment]=useState(null);
  const [selectedBlog,setSelectedBlog]=useState(null);
  const [journals,setJournals]=useState([
    {id:1,date:"Today",prompt:"What's been weighing on you today?",text:"The work project is stressful but I broke it into smaller steps. That helped enormously.",sentiment:0.68,mood:7,activities:["📝","💪"],tags:["work","progress"]},
    {id:2,date:"Yesterday",prompt:"Describe a peaceful moment.",text:"Morning coffee in the garden. Just sitting. Ten genuinely restorative minutes.",sentiment:0.85,mood:8,activities:["☕","🌳"],tags:["nature","rest","calm"]},
  ]);
  const [habits,setHabits]=useState(HABITS_DATA);
  const [moodLogs]=useState(SAMPLE_WEEK);
  const [todayMood,setTodayMood]=useState({mood:7,stress:4,sleep:7,energy:6});
  const [blogs,setBlogs]=useState(BLOG_POSTS);
  const [communityPosts,setCommunityPosts]=useState(COMMUNITY_POSTS);
  const [petLevel,setPetLevel]=useState(3);

  const shared={T,user,plan,setPlan,journals,setJournals,habits,setHabits,moodLogs,todayMood,setTodayMood,activeAssessment,setActiveAssessment,setCrisisMode,setShowBreathe,setShowCrisis,setTab,selectedBlog,setSelectedBlog,blogs,setBlogs,communityPosts,setCommunityPosts,petLevel,setPetLevel,onLogout,onAdmin,themeKey,setThemeKey,darkMode,setDarkMode};

  const NAV=[
    {id:"home",emoji:"🏠",label:"Home"},
    {id:"aria",emoji:"🌿",label:"Aria"},
    {id:"track",emoji:"📊",label:"Track"},
    {id:"journal",emoji:"📓",label:"Journal"},
    {id:"community",emoji:"🤝",label:"Community"},
    {id:"more",emoji:"⋯",label:"More"},
  ];

  return(
    <div style={{display:"flex",flexDirection:"column",height:"100vh",background:T.bg,overflow:"hidden",transition:"background 0.3s"}}>
      {crisisMode&&(
        <div onClick={()=>setShowCrisis(true)} style={{background:`linear-gradient(90deg,${T.accent},#c0392b)`,color:"white",padding:"8px 16px",textAlign:"center",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
          <span style={{animation:"pulse 1.5s infinite"}}>💚</span> You are not alone — tap here for immediate support
        </div>
      )}

      {/* TOP BAR */}
      <div style={{background:T.card,borderBottom:`1px solid ${T.border}`,padding:"0 16px",height:54,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,boxShadow:`0 1px 10px ${T.shadow}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:30,height:30,background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <svg width={16} height={16} viewBox="0 0 48 48" fill="none"><path d="M24 4C24 4 9 17 9 27C9 37 24 45 24 45C24 45 39 37 39 27C39 17 24 4 24 4Z" fill="white" opacity={0.9}/></svg>
          </div>
          <span style={{fontFamily:"'Fraunces',serif",fontSize:18,fontWeight:500,color:T.ink}}>Global Public Health</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          {plan==="premium"&&<span style={{background:T.goldL,color:T.gold,border:`1px solid ${T.gold}44`,borderRadius:20,padding:"2px 9px",fontSize:10,fontWeight:800,fontFamily:"'Nunito',sans-serif",letterSpacing:"0.5px"}}>✦ PRO</span>}
          <button onClick={()=>setDarkMode(d=>!d)} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:8,width:30,height:30,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>{darkMode?"☀️":"🌙"}</button>
          <div style={{width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"white",fontFamily:"'Nunito',sans-serif"}}>{user?.initials}</div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{flex:1,overflow:"hidden",position:"relative"}}>
        {tab==="home"      && <HomeTab {...shared}/>}
        {tab==="aria"      && <AriaTab {...shared}/>}
        {tab==="track"     && <TrackTab {...shared}/>}
        {tab==="journal"   && <JournalTab {...shared}/>}
        {tab==="community" && <CommunityTab {...shared}/>}
        {tab==="more"      && <MoreTab {...shared}/>}
        {tab==="blog"      && <BlogTab {...shared}/>}
        {tab==="tests"     && <TestsTab {...shared}/>}
        {tab==="calculator"&& <CalculatorTab {...shared}/>}
        {tab==="wellness"  && <WellnessSpaceTab {...shared}/>}
        {tab==="profile"   && <ProfileTab {...shared}/>}
      </div>

      {/* BOTTOM NAV */}
      <div style={{background:T.card,borderTop:`1px solid ${T.border}`,display:"flex",justifyContent:"space-around",padding:"5px 0 10px",flexShrink:0,boxShadow:`0 -1px 10px ${T.shadow}`}}>
        {NAV.map(n=>(
          <button key={n.id} onClick={()=>setTab(n.id)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"4px 8px",minWidth:44,transition:"all 0.2s"}}>
            <span style={{fontSize:tab===n.id?22:18,transition:"all 0.2s",filter:tab!==n.id?"grayscale(50%) opacity(0.5)":"none",transform:tab===n.id?"scale(1.18)":"scale(1)"}}>{n.emoji}</span>
            <span style={{fontSize:9,fontWeight:tab===n.id?800:600,color:tab===n.id?T.primary:T.inkFaint,fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:"0.5px"}}>{n.label}</span>
            {tab===n.id&&<div style={{width:18,height:2.5,background:T.primary,borderRadius:2}}/>}
          </button>
        ))}
      </div>

      {/* OVERLAYS */}
      {showBreathe&&<BreathingOverlay T={T} onClose={()=>setShowBreathe(false)}/>}
      {showCrisis&&<CrisisOverlay T={T} onClose={()=>setShowCrisis(false)}/>}
      {activeAssessment&&<AssessmentModal T={T} a={activeAssessment} onClose={()=>setActiveAssessment(null)}/>}
    </div>
  );
}

// ─── HOME TAB ───────────────────────────────────────────────────
function HomeTab({T,user,todayMood,moodLogs,habits,setTab,setShowBreathe,petLevel,setPetLevel}){
  const h=new Date().getHours();
  const g=h<12?"Good morning":h<17?"Good afternoon":"Good evening";
  const avg=(moodLogs.reduce((a,b)=>a+b.mood,0)/moodLogs.length).toFixed(1);
  const moodObj=MOODS_DATA.find(m=>m.score===todayMood.mood)||MOODS_DATA[6];

  return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      {/* Greeting */}
      <div style={{marginBottom:20,animation:"fadeUp 0.5s ease"}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:30,fontWeight:400,color:T.ink,lineHeight:1.2}}>{g},<br/><em style={{fontStyle:"italic",color:T.primary}}>{user?.name||"friend"}</em></h2>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkLight,marginTop:5}}>How are you feeling today? {moodObj.emoji}</p>
      </div>

      {/* Today card */}
      <div style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,borderRadius:22,padding:20,marginBottom:14,boxShadow:`0 8px 28px ${T.primary}35`,animation:"fadeUp 0.5s 0.05s ease both"}}>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:"rgba(255,255,255,0.7)",textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:14}}>Today's Wellness</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
          {[["Mood",todayMood.mood,"😊"],["Stress",todayMood.stress,"😤"],["Sleep",todayMood.sleep,"😴"],["Energy",todayMood.energy,"⚡"]].map(([l,v,ic])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:20,marginBottom:3}}>{ic}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:"white"}}>{v}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:"rgba(255,255,255,0.6)",textTransform:"uppercase",letterSpacing:"0.5px"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{marginBottom:14,animation:"fadeUp 0.5s 0.1s ease both"}}>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:10}}>Quick Actions</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {label:"Talk to Aria",sub:"AI companion",emoji:"🌿",action:()=>setTab("aria"),bg:T.primary,text:"white"},
            {label:"Box Breathing",sub:"2 mins to calm",emoji:"🌬️",action:()=>setShowBreathe(true),bg:T.card,text:T.ink},
            {label:"Log My Mood",sub:"Track how you feel",emoji:"😊",action:()=>setTab("track"),bg:T.card,text:T.ink},
            {label:"Wellness Space",sub:"Your safe place",emoji:"🌸",action:()=>setTab("wellness"),bg:T.card,text:T.ink},
          ].map(item=>(
            <button key={item.label} onClick={item.action} style={{background:item.bg,border:`1px solid ${item.bg===T.card?T.border:item.bg}`,borderRadius:16,padding:"14px 12px",cursor:"pointer",textAlign:"left",boxShadow:item.bg===T.primary?`0 4px 18px ${T.primary}35`:`0 2px 8px ${T.shadow}`,transition:"all 0.2s",display:"flex",flexDirection:"column",gap:4}}>
              <span style={{fontSize:24}}>{item.emoji}</span>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:800,color:item.text}}>{item.label}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:item.bg===T.primary?"rgba(255,255,255,0.65)":T.inkLight}}>{item.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Virtual pet */}
      <div style={{background:`linear-gradient(135deg,${T.accentL},${T.bg})`,border:`1px solid ${T.accent}44`,borderRadius:18,padding:18,marginBottom:14,animation:"fadeUp 0.5s 0.15s ease both"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div onClick={()=>setPetLevel(l=>Math.min(l+1,10))} style={{width:56,height:56,borderRadius:"50%",background:`${T.accent}18`,border:`2px solid ${T.accent}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,cursor:"pointer",animation:"float 4s ease-in-out infinite",flexShrink:0}}>
            {petLevel<4?"🌱":petLevel<7?"🌿":"🌳"}
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:800,color:T.ink}}>Your Companion · Level {petLevel}</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:2}}>Growing with your wellness journey</div>
            <div style={{height:5,background:T.bg3,borderRadius:3,marginTop:8,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${petLevel*10}%`,background:`linear-gradient(90deg,${T.accent},${T.primary})`,borderRadius:3,transition:"width 0.5s"}}/>
            </div>
          </div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkLight,textAlign:"right"}}>{petLevel}/10<br/>growth</div>
        </div>
      </div>

      {/* 7-day mini chart */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,marginBottom:14,boxShadow:`0 2px 10px ${T.shadow}`,animation:"fadeUp 0.5s 0.2s ease both"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px"}}>This Week</div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:20,fontWeight:800,color:T.primary}}>{avg}<span style={{fontSize:11,color:T.inkLight,fontWeight:600}}>/10</span></div>
        </div>
        <div style={{display:"flex",alignItems:"flex-end",gap:5,height:60}}>
          {moodLogs.map((l,i)=>(
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
              <div style={{width:"100%",borderRadius:"4px 4px 0 0",background:l.mood>=7?T.primary:l.mood>=5?T.gold:`${T.accent}`,height:`${(l.mood/10)*52}px`,minHeight:4,transition:"height 0.5s"}}/>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:8,color:T.inkFaint,fontWeight:600}}>{l.day}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Habit highlights */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,marginBottom:14,boxShadow:`0 2px 10px ${T.shadow}`,animation:"fadeUp 0.5s 0.25s ease both"}}>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>Active Streaks</div>
        {habits.filter(h=>h.streak>0).slice(0,3).map(h=>(
          <div key={h.id} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
            <span style={{fontSize:20}}>{h.emoji}</span>
            <div style={{flex:1}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:700,color:T.ink}}>{h.name}</div>
              <div style={{height:4,background:T.bg3,borderRadius:2,marginTop:4}}>
                <div style={{height:"100%",width:`${Math.min((h.streak/21)*100,100)}%`,background:h.color,borderRadius:2}}/>
              </div>
            </div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:800,color:h.color}}>🔥{h.streak}</div>
          </div>
        ))}
      </div>

      {/* AI Insight */}
      <div style={{background:`linear-gradient(135deg,${T.accentL},${T.goldL})`,border:`1px solid ${T.accent}33`,borderRadius:18,padding:18,animation:"fadeUp 0.5s 0.3s ease both"}}>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.accent,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:8}}>💡 Aria's Insight</div>
        <p style={{fontFamily:"'Fraunces',serif",fontSize:14,color:T.inkMid,lineHeight:1.8,fontStyle:"italic"}}>"Your mood tracks above your monthly average this week. Saturday's rest pattern is working — protect it. Your Tuesday stress pattern has appeared three weeks running; that's worth exploring together."</p>
      </div>
    </div>
  );
}

// ─── ARIA TAB (AI Chat + Voice) ─────────────────────────────────
function AriaTab({T,user,todayMood,setCrisisMode,setShowBreathe,setShowCrisis}){
  const [msgs,setMsgs]=useState([]);
  const [input,setInput]=useState("");
  const [typing,setTyping]=useState(false);
  const [persona,setPersona]=useState(PERSONAS[0]);
  const [history,setHistory]=useState([]);
  const [qrList,setQRList]=useState([]);
  const [moodStep,setMoodStep]=useState(0);
  const [tempMood,setTempMood]=useState({});
  const [voiceMode,setVoiceMode]=useState(false);
  const [vStatus,setVStatus]=useState("idle");
  const [vTranscript,setVTranscript]=useState("");
  const [vListening,setVListening]=useState(false);
  const endRef=useRef(null);
  const recogRef=useRef(null);
  const now=()=>new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});

  useEffect(()=>{
    setTimeout(()=>{
      const h=new Date().getHours();
      const g=h<12?"Good morning":h<17?"Good afternoon":"Good evening";
      addBot(`${g}, ${user?.name||"friend"}.\n\nI'm ${persona.name} — ${persona.role} at Global Public Health.\n\nI'm here to listen, without judgement and without rush. You can share anything — how your day went, something weighing on you, or simply how you feel right now.\n\nHow are you today?`);
      storeQR(["I'm feeling anxious","Work is overwhelming me","I can't sleep","I just need to talk","Start mood check-in","Guide me through breathing"],setQRList);
    },300);
  },[]);

  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"});},[msgs,typing]);

  const addBot=(text)=>setMsgs(m=>[...m,{id:Date.now()+1,role:"bot",text,time:now()}]);
  const addUser=(text)=>setMsgs(m=>[...m,{id:Date.now(),role:"user",text,time:now()}]);

  const callClaude=async(text)=>{
    const sys=`You are ${persona.name}, ${persona.role} at Global Public Health by GPH Community Ltd (info@gphcommunity.com). 

Personality: ${persona.id==="aria"?"warm, deeply empathetic, like a trusted brilliant friend":persona.id==="maya"?"calm, CBT-informed therapist, evidence-based and compassionate":persona.id==="sol"?"energetic, practical wellness coach, action-oriented":persona.id==="luna"?"ultra-calm, slow and soothing sleep specialist":"patient, structured, understanding ADHD specialist"}.

CORE PRINCIPLES:
- Always validate feelings BEFORE suggesting anything
- Never rush to solutions — be present first
- Use warm, natural language — not clinical or AI-sounding
- 2-3 paragraphs max per response, conversational
- End with one gentle curious question
- NEVER diagnose, NEVER prescribe medication
- For crisis language: respond with profound compassion first, then gently provide: Samaritans 116 123, Text SHOUT to 85258, Emergency 999

Mood context: Mood ${todayMood.mood}/10, Stress ${todayMood.stress}/10, Sleep ${todayMood.sleep}/10.
Contact: info@gphcommunity.com`;

    const h2=[...history,{role:"user",content:text}];
    setHistory(h2);
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:500,system:sys,messages:h2.slice(-14)})
      });
      const d=await r.json();
      const rep=d.content?.[0]?.text||fallback(text);
      setHistory(hh=>[...hh,{role:"assistant",content:rep}]);
      return rep;
    }catch{return fallback(text);}
  };

  const fallback=(t)=>{
    const l=t.toLowerCase();
    if(l.includes("anxi")||l.includes("panic"))return `I hear you — and what you're feeling is completely real. Anxiety has a way of making everything feel urgent and heavy at the same time.\n\nLet's slow things down, just for a moment. Can you take one slow breath with me — in for four, hold, out for four?\n\nWhat do you think has been triggering it most?`;
    if(l.includes("stress")||l.includes("overwhelm"))return `It sounds like you're carrying a lot right now. That kind of sustained pressure is genuinely exhausting.\n\nBefore we think about what to do — what's the one thing weighing on you most heavily today?\n\nNaming it sometimes creates a small but real breathing space.`;
    if(l.includes("sleep"))return `Poor sleep affects absolutely everything — mood, focus, patience, resilience. You're right to take it seriously.\n\nA consistent wake time, even on weekends, is the most effective single change most people can make. Your body clock anchors everything else.\n\nWhat does your current evening routine look like?`;
    if(l.includes("sad")||l.includes("depress")||l.includes("empty"))return `I'm really glad you reached out. That flat, heavy feeling is one of the hardest things to carry — especially because it makes reaching out for help harder.\n\nYou don't need to explain or justify how you feel. It's real, and it matters.\n\nCan you tell me a little about when it feels heaviest?`;
    return `Thank you for trusting me with that.\n\nI want to genuinely understand what you're going through — it matters to me.\n\nTell me a bit more about what's been happening. There's no rush at all.`;
  };

  // VOICE
  const startVoice=()=>{setVoiceMode(true);setVStatus("ready");addBot(`Voice mode is active. I'm listening — speak naturally, take all the time you need.\n\nTap the microphone button whenever you're ready.`);};

  const toggleListen=()=>{
    if(!vListening){
      setVListening(true);setVStatus("listening");setVTranscript("");
      if("webkitSpeechRecognition" in window||"SpeechRecognition" in window){
        const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
        const r=new SR();r.continuous=false;r.interimResults=true;r.lang="en-GB";
        r.onresult=(e)=>{const t=Array.from(e.results).map(r=>r[0].transcript).join("");setVTranscript(t);if(e.results[e.results.length-1].isFinal){setVListening(false);setVStatus("thinking");handleVoiceSend(t);}};
        r.onerror=()=>{setVListening(false);setVStatus("ready");};
        r.start();recogRef.current=r;
      }else{
        setTimeout(()=>{setVListening(false);setVStatus("thinking");const samples=["I've been really anxious lately","Work stress is overwhelming","I can't seem to get good sleep","I just feel low today"];handleVoiceSend(samples[Math.floor(Math.random()*samples.length)]);},2500);
      }
    }else{recogRef.current?.stop();setVListening(false);setVStatus("ready");}
  };

  const speak=(text)=>{
    if("speechSynthesis" in window){
      window.speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(text.replace(/\n/g," ").replace(/\*\*(.*?)\*\*/g,"$1"));
      u.rate=0.87;u.pitch=1.05;u.lang="en-GB";u.volume=0.95;
      const voices=window.speechSynthesis.getVoices();
      const pref=voices.find(v=>v.name.includes("Samantha")||v.name.includes("Karen")||v.lang==="en-GB");
      if(pref)u.voice=pref;
      u.onstart=()=>setVStatus("speaking");
      u.onend=()=>setVStatus("ready");
      window.speechSynthesis.speak(u);
    }
  };

  const handleVoiceSend=async(text)=>{addUser(text);setVTranscript("");const rep=await callClaude(text);addBot(rep);setVStatus("speaking");speak(rep);};

  const stopVoice=()=>{window.speechSynthesis?.cancel();recogRef.current?.stop();setVoiceMode(false);setVListening(false);setVStatus("idle");setVTranscript("");};

  const send=async(textArg)=>{
    const text=textArg||input;if(!text?.trim())return;
    setInput("");setQRList([]);addUser(text);
    if(CRISIS.some(k=>text.toLowerCase().includes(k))){
      setCrisisMode(true);setTyping(true);
      setTimeout(()=>{setTyping(false);addBot(`I'm so glad you're talking to me. What you've shared sounds incredibly painful — and you matter deeply. 💙\n\nRight now, you deserve to speak with a real, trained person who can truly be with you.\n\n🌿 Samaritans: 116 123 — free, 24 hours, always\n📱 Text SHOUT to 85258 — free text support\n🆘 Emergency: 999 if in immediate danger\n\nI'm still right here. What's been happening?`);setShowCrisis(true);storeQR(["I'll call Samaritans","I'm safe, just struggling","Keep talking with me"],setQRList);},1800);
      return;
    }
    const l=text.toLowerCase();
    if(l.includes("breath")){addBot("Let's breathe together. Box breathing activates your parasympathetic nervous system — it physically shifts you toward calm in under two minutes.\n\nFind somewhere comfortable. I'm opening the guide for you.");setTimeout(()=>setShowBreathe(true),700);return;}
    if(l.includes("mood check")||l.includes("check-in")||l.includes("check in")){startMoodCheck();return;}
    const numM=text.match(/^(\d+)$/);if(numM&&moodStep>0){handleMoodStep(parseInt(numM[1]));return;}
    setTyping(true);const rep=await callClaude(text);setTyping(false);addBot(rep);
    if(l.includes("anxi"))storeQR(["Start breathing 🌬️","5-4-3-2-1 grounding","Keep talking"],setQRList);
    else if(l.includes("sleep"))storeQR(["Sleep tips","Breathing for sleep","Keep talking"],setQRList);
    else storeQR(["Tell me more","Try breathing 🌬️","Open journal","Give me a tip"],setQRList);
  };

  const startMoodCheck=()=>{setMoodStep(1);setTempMood({});addBot("Let's check in gently. Four quick questions.\n\n**Mood** right now — 1 (very low) to 10 (wonderful)?");storeQR(["1","2","3","4","5","6","7","8","9","10"],setQRList);};

  const handleMoodStep=(s)=>{
    if(s<1||s>10)return;
    if(moodStep===1){setTempMood(p=>({...p,mood:s}));setMoodStep(2);addBot(`Mood at ${s}.\n\n**Stress level** — 1 (very calm) to 10 (very stressed)?`);storeQR(["1","2","3","4","5","6","7","8","9","10"],setQRList);}
    else if(moodStep===2){setTempMood(p=>({...p,stress:s}));setMoodStep(3);addBot(`Got it. **Sleep** last night — 1 (terrible) to 10 (perfectly restorative)?`);storeQR(["1","2","3","4","5","6","7","8","9","10"],setQRList);}
    else if(moodStep===3){setTempMood(p=>({...p,sleep:s}));setMoodStep(4);addBot(`And **energy** — 1 (drained) to 10 (fully energised)?`);storeQR(["1","2","3","4","5","6","7","8","9","10"],setQRList);}
    else if(moodStep===4){
      const final={...tempMood,energy:s};setMoodStep(0);
      let r=`✅ Check-in complete.\n\nMood ${final.mood}/10 · Stress ${final.stress}/10 · Sleep ${final.sleep}/10 · Energy ${final.energy}/10\n\n`;
      if(final.stress>=7)r+="Stress is elevated. Shall we try box breathing together, or talk through what's driving it?";
      else if(final.mood<=4)r+="A low day — that's okay. You don't have to be okay to be here. What's felt heaviest?";
      else r+=final.mood>=7?"You're doing genuinely well today. What's been good?":"A middling day. Where would be most helpful to focus?";
      addBot(r);storeQR(["Let's talk about it","Try breathing 🌬️","Give me a coping tip","Open journal"],setQRList);
    }
  };

  // VOICE MODE UI
  if(voiceMode)return(
    <div style={{height:"100%",background:`linear-gradient(160deg,${T.sageL} 0%,${T.bg} 60%)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:28,position:"relative"}}>
      <button onClick={stopVoice} style={{position:"absolute",top:14,right:14,background:T.card,border:`1px solid ${T.border}`,borderRadius:20,padding:"7px 14px",fontSize:12,color:T.inkMid,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>✕ Exit</button>
      <div style={{position:"relative",marginBottom:28}}>
        {vStatus==="speaking"&&[1,2,3].map(i=><div key={i} style={{position:"absolute",inset:0,borderRadius:"50%",border:`2px solid ${T.primary}`,animation:`ripple ${1+i*0.3}s ${i*0.3}s ease-out infinite`,opacity:0.35}}/>)}
        <div style={{width:120,height:120,borderRadius:"50%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:50,boxShadow:`0 10px 36px ${T.primary}45`,animation:vStatus==="speaking"?"float 2s ease-in-out infinite":"none",position:"relative",zIndex:1}}>{persona.avatar}</div>
      </div>
      <h2 style={{fontFamily:"'Fraunces',serif",fontSize:26,fontWeight:400,color:T.ink,marginBottom:4}}>{persona.name}</h2>
      <p style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkLight,marginBottom:8}}>{persona.role}</p>
      <div style={{height:34,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
        {vListening&&<div style={{display:"flex",gap:4,alignItems:"flex-end"}}>{[0,1,2,3,4].map(i=><div key={i} style={{width:5,background:T.primary,borderRadius:3,animation:`vwave 0.8s ${i*0.12}s ease-in-out infinite`}}/>)}</div>}
        {vStatus==="speaking"&&<div style={{display:"flex",gap:4,alignItems:"flex-end"}}>{[0,1,2,3,4,5,6].map(i=><div key={i} style={{width:4,background:T.sage,borderRadius:3,animation:`vwave 0.6s ${i*0.08}s ease-in-out infinite`}}/>)}</div>}
        {vStatus==="thinking"&&<div style={{display:"flex",gap:6}}>{[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:"50%",background:T.sage,animation:`pulse 1.2s ${i*0.2}s infinite`}}/>)}</div>}
        {vStatus==="ready"&&<p style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkLight,fontStyle:"italic"}}>Tap to speak</p>}
      </div>
      {vTranscript&&<div style={{background:T.card,borderRadius:14,padding:"11px 18px",marginBottom:18,maxWidth:280,width:"100%",textAlign:"center",boxShadow:`0 2px 10px ${T.shadow}`}}><p style={{fontFamily:"'Fraunces',serif",fontSize:13,color:T.inkMid,fontStyle:"italic"}}>"{vTranscript}"</p></div>}
      <button onClick={toggleListen} style={{width:70,height:70,borderRadius:"50%",background:vListening?T.accent:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,boxShadow:`0 8px 24px ${vListening?T.accent+60:T.primary+60}`,transition:"all 0.3s",transform:vListening?"scale(1.1)":"scale(1)"}}>
        {vListening?"⏹":"🎤"}
      </button>
      <p style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkFaint,marginTop:14,textAlign:"center",lineHeight:1.7}}>
        {vListening?"Listening — speak naturally, take your time":vStatus==="speaking"?"Speaking — I'll listen when done":"Tap to speak · Tap again to stop"}
      </p>
    </div>
  );

  return(
    <div style={{display:"flex",flexDirection:"column",height:"100%",background:T.bg}}>
      {/* Persona row */}
      <div style={{padding:"8px 12px 7px",display:"flex",gap:7,overflowX:"auto",scrollbarWidth:"none",flexShrink:0,background:T.card,borderBottom:`1px solid ${T.border}`}}>
        {PERSONAS.map(p=>(
          <button key={p.id} onClick={()=>{setPersona(p);setHistory([]);setMsgs([]);setTimeout(()=>{addBot(`I'm ${p.name}, your ${p.role}. I'm here.\n\nHow are you today?`);storeQR(["I'm anxious","Work is hard","I can't sleep","I need to talk"],setQRList);},100);}} style={{flexShrink:0,padding:"5px 12px",borderRadius:20,border:`1.5px solid ${persona.id===p.id?p.color:T.border}`,background:persona.id===p.id?`${p.color}15`:T.bg,color:persona.id===p.id?p.color:T.inkLight,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",display:"flex",alignItems:"center",gap:5,transition:"all 0.2s"}}>
            <span style={{fontSize:13}}>{p.avatar}</span>{p.name}
          </button>
        ))}
        <button onClick={startVoice} style={{flexShrink:0,padding:"5px 12px",borderRadius:20,border:`1.5px solid ${T.accent}`,background:`${T.accent}12`,color:T.accent,fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",marginLeft:"auto",display:"flex",alignItems:"center",gap:4}}>🎙️ Voice</button>
      </div>

      {/* Messages */}
      <div style={{flex:1,overflowY:"auto",padding:"12px 12px 4px",display:"flex",flexDirection:"column",gap:4}}>
        {msgs.length===0&&(
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:12,opacity:0.55}}>
            <div style={{fontSize:52,animation:"float 4s ease-in-out infinite"}}>{persona.avatar}</div>
            <div style={{textAlign:"center"}}>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:22,color:T.ink,marginBottom:4}}>{persona.name}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight}}>{persona.role} · Here whenever you're ready</div>
            </div>
          </div>
        )}
        {msgs.map(msg=>(
          <div key={msg.id} style={{display:"flex",flexDirection:msg.role==="user"?"row-reverse":"row",alignItems:"flex-end",gap:7,marginBottom:2,animation:"fadeUp 0.3s ease"}}>
            {msg.role==="bot"&&<div style={{width:26,height:26,borderRadius:"50%",background:`${persona.color}18`,border:`1.5px solid ${persona.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0}}>{persona.avatar}</div>}
            <div style={{maxWidth:"74%",padding:"10px 14px 7px",borderRadius:msg.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",background:msg.role==="user"?`linear-gradient(135deg,${T.primary},${T.primaryL})`:T.card,boxShadow:`0 2px 8px ${T.shadow}`,border:msg.role==="bot"?`1px solid ${T.border}`:"none"}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:msg.role==="user"?"white":T.ink,lineHeight:1.65}} dangerouslySetInnerHTML={{__html:msg.text.replace(/\n/g,"<br>").replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>")}}/>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:msg.role==="user"?"rgba(255,255,255,0.5)":T.inkFaint,textAlign:"right",marginTop:4}}>{msg.time}</div>
            </div>
          </div>
        ))}
        {typing&&(
          <div style={{display:"flex",alignItems:"flex-end",gap:7,animation:"fadeUp 0.3s ease"}}>
            <div style={{width:26,height:26,borderRadius:"50%",background:`${persona.color}18`,border:`1.5px solid ${persona.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>{persona.avatar}</div>
            <div style={{padding:"12px 15px",background:T.card,border:`1px solid ${T.border}`,borderRadius:"18px 18px 18px 4px",display:"flex",gap:5,boxShadow:`0 2px 8px ${T.shadow}`}}>
              {[0,1,2].map(i=><div key={i} style={{width:7,height:7,borderRadius:"50%",background:T.sage,animation:`pulse 1.2s ${i*0.18}s infinite`}}/>)}
            </div>
          </div>
        )}
        <div ref={endRef}/>
      </div>

      {/* Quick replies */}
      {qrList.length>0&&(
        <div style={{padding:"5px 12px 3px",display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",flexShrink:0}}>
          {qrList.map(r=><button key={r.i} onClick={()=>send(getQR(r.i))} style={{flexShrink:0,padding:"5px 13px",background:T.card,border:`1.5px solid ${T.border}`,borderRadius:18,fontSize:12,color:T.inkMid,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",boxShadow:`0 1px 4px ${T.shadow}`,whiteSpace:"nowrap"}}>{r.t}</button>)}
        </div>
      )}

      {/* Tools */}
      <div style={{display:"flex",gap:7,padding:"5px 12px 4px",flexShrink:0}}>
        {[["🌬️","Breathe",()=>send("start breathing")],["📊","Check-in",()=>startMoodCheck()],["🌍","Ground",()=>send("5-4-3-2-1 grounding")]].map(([icon,l,action])=>(
          <button key={l} onClick={action} style={{flex:1,background:T.bg2,border:`1px solid ${T.border}`,borderRadius:10,padding:"7px",color:T.inkMid,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>{icon} {l}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{padding:"8px 12px 12px",background:T.card,borderTop:`1px solid ${T.border}`,display:"flex",gap:8,alignItems:"flex-end",flexShrink:0,boxShadow:`0 -2px 8px ${T.shadow}`}}>
        <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} placeholder={`Message ${persona.name}...`} rows={1} style={{flex:1,background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:13,padding:"10px 14px",fontSize:14,color:T.ink,resize:"none",outline:"none",fontFamily:"'Nunito',sans-serif",lineHeight:1.5,maxHeight:100,minHeight:40,transition:"border-color 0.2s"}}/>
        <button onClick={()=>send()} style={{width:42,height:42,borderRadius:13,background:input.trim()?`linear-gradient(135deg,${T.primary},${T.primaryL})`:`${T.primary}40`,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.2s",boxShadow:input.trim()?`0 4px 14px ${T.primary}40`:"none"}}>
          <svg width={17} height={17} viewBox="0 0 24 24" fill="white"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/></svg>
        </button>
      </div>
    </div>
  );
}

// ─── TRACK TAB ──────────────────────────────────────────────────
function TrackTab({T,moodLogs,todayMood,setTodayMood,habits,setHabits}){
  const [subTab,setSubTab]=useState("mood");
  const [showMoodLog,setShowMoodLog]=useState(false);
  const [selectedMood,setSelectedMood]=useState(null);
  const [selectedActivities,setSelectedActivities]=useState([]);
  const [note,setNote]=useState("");

  const avg=(moodLogs.reduce((a,b)=>a+b.mood,0)/moodLogs.length).toFixed(1);
  const avgStress=(moodLogs.reduce((a,b)=>a+b.stress,0)/moodLogs.length).toFixed(1);
  const avgSleep=(moodLogs.reduce((a,b)=>a+b.sleep,0)/moodLogs.length).toFixed(1);
  const avgSteps=Math.round(moodLogs.reduce((a,b)=>a+b.steps,0)/moodLogs.length);
  const burnout=Math.round(parseFloat(avgStress)*10);

  const TABS=[["mood","Mood"],["health","Health"],["habits","Habits"],["stats","Stats"]];

  const logMood=()=>{
    if(!selectedMood)return;
    setTodayMood(prev=>({...prev,mood:selectedMood.score}));
    setShowMoodLog(false);setSelectedMood(null);setSelectedActivities([]);setNote("");
  };

  return(
    <div style={{height:"100%",display:"flex",flexDirection:"column"}}>
      {/* Sub-tabs */}
      <div style={{display:"flex",gap:0,padding:"0 14px",background:T.card,borderBottom:`1px solid ${T.border}`,flexShrink:0}}>
        {TABS.map(([id,label])=>(
          <button key={id} onClick={()=>setSubTab(id)} style={{flex:1,background:"none",border:"none",borderBottom:`3px solid ${subTab===id?T.primary:"transparent"}`,padding:"11px 0",color:subTab===id?T.ink:T.inkLight,fontSize:12,fontWeight:subTab===id?800:600,cursor:"pointer",fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:"0.5px",transition:"all 0.2s"}}>{label}</button>
        ))}
      </div>

      <div style={{flex:1,overflowY:"auto",padding:14}}>
        {/* MOOD */}
        {subTab==="mood"&&(
          <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
            {/* Log mood button */}
            <button onClick={()=>setShowMoodLog(true)} style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:18,padding:20,cursor:"pointer",textAlign:"left",boxShadow:`0 6px 22px ${T.primary}35`,display:"flex",alignItems:"center",gap:14}}>
              <div style={{fontSize:40}}>😊</div>
              <div>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:15,fontWeight:800,color:"white"}}>Log Today's Mood</div>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:"rgba(255,255,255,0.7)",marginTop:2}}>Tap to record how you feel + activities</div>
              </div>
            </button>

            {/* Week chart */}
            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 10px ${T.shadow}`}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>7-Day Mood</div>
              <div style={{display:"flex",alignItems:"flex-end",gap:5,height:80}}>
                {moodLogs.map((l,i)=>{
                  const mObj=MOODS_DATA.find(m=>m.score===l.mood)||MOODS_DATA[4];
                  return(
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:T.inkLight}}>{l.mood}</div>
                      <div title={l.note} style={{width:"100%",borderRadius:"5px 5px 0 0",background:mObj.color,height:`${(l.mood/10)*68}px`,minHeight:4,cursor:"help"}}/>
                      <div style={{fontSize:10}}>{mObj.emoji}</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:8,color:T.inkFaint}}>{l.day}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Year in pixels teaser */}
            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 10px ${T.shadow}`}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>Year in Pixels — 2025</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:3}}>
                {Array.from({length:147}).map((_,i)=>{
                  const moodVals=[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,4,6,7,8,7,5,9,8,7,6,8,5,4,7,8,9,8,7,6,5,7,8,9,7,6,8,7,9,10,8,7,6,5,4,6,8,7,9,8,7,5,6,7,8,9,7,6,5,8,7,6,9,8,7,6,5,7,8,9,8,7,6,5,4,6,7,8,9,7,8,6,5,7,8,9,7,8,6,9,8,7,6,5,4,6,7,8,9,8,7,6,8,9,7,6,8,7,9,6,7,8,9,7,6,8,7,9,8,7,6,5,4,7,8,9,7,8,6,7,8,9,7,8,6,5,7,8];
                  const v=moodVals[i];
                  const mObj=v?MOODS_DATA.find(m=>m.score===v):null;
                  return<div key={i} style={{width:12,height:12,borderRadius:3,background:mObj?mObj.color:`${T.bg3}`,opacity:v?0.85:0.3}} title={v?`Day ${i+1}: ${mObj?.label}`:`Day ${i+1}`}/>;
                })}
              </div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:8,fontStyle:"italic"}}>147 days logged · 218 days remaining</div>
            </div>

            {/* Burnout */}
            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 10px ${T.shadow}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:800,color:T.ink}}>🔥 Burnout Risk</div>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:burnout>60?T.accent:T.gold}}>{burnout}%</div>
              </div>
              <div style={{height:8,background:T.bg3,borderRadius:4,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${burnout}%`,background:burnout>60?`linear-gradient(90deg,${T.gold},${T.accent})`:T.primary,borderRadius:4,transition:"width 0.8s"}}/>
              </div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:8}}>
                {burnout>60?"⚠️ Elevated — prioritise rest and reduce commitments":burnout>40?"⚡ Moderate — watch your energy":"✅ Healthy range"}
              </div>
            </div>
          </div>
        )}

        {/* HEALTH */}
        {subTab==="health"&&(
          <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
            {/* Device cards */}
            <div style={{background:`linear-gradient(135deg,${T.bg2},${T.card})`,border:`1px solid ${T.border}`,borderRadius:18,padding:18}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>⌚ Health Connect</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {[["🍎","Apple Health","Connected",T.primary],["🟢","Google Fit","Connect",T.inkLight],["⌚","Apple Watch","Connected",T.primary],["📊","Samsung Health","Connect",T.inkLight],["🔵","Fitbit","Connect",T.inkLight],["⬛","Garmin","Connect",T.inkLight]].map(([icon,name,status,col])=>(
                  <button key={name} style={{background:status==="Connected"?`${col}10`:T.bg2,border:`1px solid ${status==="Connected"?`${col}44`:T.border}`,borderRadius:12,padding:"10px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:8,textAlign:"left",fontFamily:"'Nunito',sans-serif",transition:"all 0.2s"}}>
                    <span style={{fontSize:18}}>{icon}</span>
                    <div>
                      <div style={{fontSize:11,fontWeight:700,color:T.ink}}>{name}</div>
                      <div style={{fontSize:10,color:status==="Connected"?col:T.inkFaint,fontWeight:600}}>{status}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Health metrics */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[["👟","Steps",`${avgSteps.toLocaleString()}`,"/ 10,000 goal",T.primary],["❤️","Avg HR","67 bpm","Resting HR","#e74c3c"],["😴","Sleep Avg",avgSleep+"/10","hrs quality","#5c6ea0"],["🔥","Calories","1,847","kcal today",T.accent]].map(([icon,l,v,sub,col])=>(
                <div key={l} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:16,boxShadow:`0 2px 8px ${T.shadow}`}}>
                  <div style={{fontSize:22,marginBottom:6}}>{icon}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:3}}>{l}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:col}}>{v}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkFaint}}>{sub}</div>
                </div>
              ))}
            </div>

            {/* Weekly steps chart */}
            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 10px ${T.shadow}`}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Steps This Week</div>
              <div style={{display:"flex",alignItems:"flex-end",gap:6,height:70}}>
                {moodLogs.map((l,i)=>(
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:8,color:T.inkLight}}>{(l.steps/1000).toFixed(1)}k</div>
                    <div style={{width:"100%",borderRadius:"3px 3px 0 0",background:l.steps>=10000?T.primary:l.steps>=7000?T.gold:T.sage,height:`${(l.steps/12000)*58}px`,minHeight:3}}/>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:8,color:T.inkFaint}}>{l.day}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* HABITS */}
        {subTab==="habits"&&(
          <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
              {[["🔥","Streak",habits.reduce((a,b)=>a+b.streak,0)+"d"],["✅","Today",habits.filter(h=>h.done[4]).length+"/"+habits.length],["🏆","Best",[...habits].sort((a,b)=>b.streak-a.streak)[0]?.streak+"d"]].map(([icon,l,v])=>(
                <div key={l} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:"13px 10px",textAlign:"center",boxShadow:`0 2px 8px ${T.shadow}`}}>
                  <div style={{fontSize:20,marginBottom:4}}>{icon}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:18,fontWeight:800,color:T.ink}}>{v}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:T.inkLight,textTransform:"uppercase",letterSpacing:"0.5px",marginTop:1}}>{l}</div>
                </div>
              ))}
            </div>
            {habits.map(h=>(
              <div key={h.id} style={{background:T.card,border:`1px solid ${h.done[4]?h.color+"33":T.border}`,borderRadius:17,padding:17,boxShadow:`0 2px 8px ${T.shadow}`,transition:"all 0.2s"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                  <div style={{display:"flex",alignItems:"center",gap:12}}>
                    <span style={{fontSize:24}}>{h.emoji}</span>
                    <div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:800,color:T.ink}}>{h.name}</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:1}}>🔥 {h.streak} day streak</div>
                    </div>
                  </div>
                  <button onClick={()=>setHabits(hh=>hh.map(x=>x.id===h.id?{...x,done:x.done.map((d,i)=>i===4?d?0:1:d),streak:x.done[4]?Math.max(0,x.streak-1):x.streak+1}:x))} style={{width:38,height:38,borderRadius:"50%",background:h.done[4]?`${h.color}18`:T.bg2,border:`2px solid ${h.done[4]?h.color:T.border}`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:h.done[4]?h.color:T.inkFaint,transition:"all 0.2s",fontWeight:800}}>{h.done[4]?"✓":"○"}</button>
                </div>
                <div style={{display:"flex",gap:5}}>
                  {["M","T","W","T","F","S","S"].map((day,i)=>(
                    <div key={`${day}${i}`} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                      <div style={{width:"100%",maxWidth:28,aspectRatio:1,borderRadius:"50%",background:h.done[i]?`${h.color}18`:T.bg2,border:`1.5px solid ${h.done[i]?h.color+"55":T.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:h.done[i]?h.color:"transparent",fontWeight:800}}>✓</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:8,color:T.inkFaint}}>{day}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button style={{background:`${T.primary}08`,border:`1.5px dashed ${T.primary}44`,borderRadius:17,padding:14,color:T.primary,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",textAlign:"center"}}>+ Add New Habit</button>
          </div>
        )}

        {/* STATS */}
        {subTab==="stats"&&(
          <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
            <div style={{background:`linear-gradient(135deg,${T.primary}18,${T.card})`,border:`1px solid ${T.primary}22`,borderRadius:18,padding:18}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.primary,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Weekly Summary</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                {[["Avg Mood",avg+"/10",T.primary],["Avg Stress",avgStress+"/10",T.accent],["Avg Sleep",avgSleep+"/10","#5c6ea0"],["Avg Steps",avgSteps.toLocaleString(),T.gold]].map(([l,v,c])=>(
                  <div key={l} style={{background:T.card,borderRadius:13,padding:"12px 13px"}}>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkLight,textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:3}}>{l}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:800,color:c}}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Achievements */}
            <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 10px ${T.shadow}`}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>Achievements</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
                {ACHIEVEMENTS.map(a=>(
                  <div key={a.id} style={{textAlign:"center",padding:"12px 8px",background:a.earned?`${T.gold}12`:T.bg2,border:`1px solid ${a.earned?T.gold+"44":T.border}`,borderRadius:14,opacity:a.earned?1:0.5}}>
                    <div style={{fontSize:24,marginBottom:4,filter:a.earned?"none":"grayscale(1)"}}>{a.icon}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:700,color:a.earned?T.ink:T.inkLight,lineHeight:1.3}}>{a.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mood log modal */}
      {showMoodLog&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,18,14,0.65)",zIndex:200,display:"flex",alignItems:"flex-end",backdropFilter:"blur(8px)",animation:"fadeIn 0.25s ease"}}>
          <div style={{background:T.card,borderRadius:"24px 24px 0 0",padding:24,width:"100%",maxHeight:"85vh",overflowY:"auto",animation:"fadeUp 0.3s ease"}}>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:400,color:T.ink,marginBottom:16}}>How are you feeling?</div>
            <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",marginBottom:16,paddingBottom:4}}>
              {MOODS_DATA.map(m=>(
                <button key={m.score} onClick={()=>setSelectedMood(m)} style={{flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"10px 10px",borderRadius:14,border:`2px solid ${selectedMood?.score===m.score?m.color:T.border}`,background:selectedMood?.score===m.score?`${m.color}15`:T.bg2,cursor:"pointer",transition:"all 0.15s"}}>
                  <span style={{fontSize:26}}>{m.emoji}</span>
                  <span style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:selectedMood?.score===m.score?m.color:T.inkLight,fontWeight:700}}>{m.label}</span>
                </button>
              ))}
            </div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Activities</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:16}}>
              {ACTIVITIES.map(([emoji,label])=>{
                const sel=selectedActivities.includes(label);
                return<button key={label} onClick={()=>setSelectedActivities(a=>sel?a.filter(x=>x!==label):[...a,label])} style={{padding:"6px 12px",borderRadius:20,border:`1.5px solid ${sel?T.primary:T.border}`,background:sel?`${T.primary}15`:T.bg2,color:sel?T.primary:T.inkMid,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"'Nunito',sans-serif",display:"flex",alignItems:"center",gap:5}}><span style={{fontSize:14}}>{emoji}</span>{label}</button>;
              })}
            </div>
            <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Add a note (optional)..." style={{width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:12,padding:"11px 14px",fontSize:13,color:T.ink,resize:"none",outline:"none",fontFamily:"'Nunito',sans-serif",minHeight:70,marginBottom:14}}/>
            <div style={{display:"flex",gap:10}}>
              <button onClick={logMood} disabled={!selectedMood} style={{flex:1,background:selectedMood?`linear-gradient(135deg,${T.primary},${T.primaryL})`:T.bg3,border:"none",borderRadius:13,padding:"13px",color:"white",fontSize:14,fontWeight:800,cursor:selectedMood?"pointer":"not-allowed",fontFamily:"'Nunito',sans-serif",opacity:selectedMood?1:0.6}}>Log Mood ✓</button>
              <button onClick={()=>setShowMoodLog(false)} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:13,padding:"13px 18px",color:T.inkMid,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── JOURNAL TAB ────────────────────────────────────────────────
function JournalTab({T,journals,setJournals,plan}){
  const [showEditor,setShowEditor]=useState(false);
  const [jText,setJText]=useState("");
  const [jPrompt,setJPrompt]=useState("");
  const [jMood,setJMood]=useState(null);

  const openNew=()=>{setJPrompt(["What's been weighing on you today?","Describe one moment of peace recently.","What are you genuinely grateful for?","What would you say to a struggling friend?","What emotion feels most present right now?","What do you need more of in your life?"][Math.floor(Math.random()*6)]);setJText("");setJMood(null);setShowEditor(true);};
  const save=()=>{
    if(!jText.trim())return;
    const tags=[];
    if(jText.toLowerCase().match(/stress|work|pressure/))tags.push("stress");
    if(jText.toLowerCase().match(/grateful|thankful|happy/))tags.push("gratitude");
    if(jText.toLowerCase().match(/anxi|worry|fear/))tags.push("anxiety");
    if(jText.toLowerCase().match(/peace|calm|still/))tags.push("calm");
    const sentiment=jText.toLowerCase().match(/grateful|happy|joy|peace|good|great/)?0.7+Math.random()*0.25:0.35+Math.random()*0.3;
    setJournals(j=>[{id:Date.now(),date:"Today",prompt:jPrompt,text:jText,sentiment,mood:jMood?.score||7,activities:[],tags},...j]);
    setShowEditor(false);
  };

  return(
    <div style={{height:"100%",overflowY:"auto",padding:16,position:"relative"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:18}}>
        <div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.ink}}>Your Journal</h2>
          <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>{journals.length} entries · AI-analysed · private</p>
        </div>
        <button onClick={openNew} style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"10px 16px",color:"white",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",boxShadow:`0 4px 14px ${T.primary}35`}}>+ New</button>
      </div>
      {journals.map((j,i)=>(
        <div key={j.id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,marginBottom:12,boxShadow:`0 2px 10px ${T.shadow}`,animation:`fadeUp 0.4s ${i*0.06}s ease both`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.primary,textTransform:"uppercase",letterSpacing:"1.5px"}}>{j.date}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,fontStyle:"italic",marginTop:2}}>"{j.prompt?.substring(0,48)}..."</div>
            </div>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <span style={{fontSize:18}}>{MOODS_DATA.find(m=>m.score===j.mood)?.emoji||"😊"}</span>
              <div style={{background:j.sentiment>0.6?`${T.sageL}`:T.goldL,border:`1px solid ${j.sentiment>0.6?T.sage+"55":T.gold+"55"}`,borderRadius:20,padding:"2px 9px",display:"flex",alignItems:"center",gap:4}}>
                <div style={{width:5,height:5,borderRadius:"50%",background:j.sentiment>0.6?T.primary:T.gold}}/>
                <span style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:j.sentiment>0.6?T.primary:T.gold,fontWeight:700}}>{(j.sentiment*100).toFixed(0)}%</span>
              </div>
            </div>
          </div>
          <p style={{fontFamily:"'Fraunces',serif",fontSize:14,color:T.ink,lineHeight:1.85,fontStyle:"italic"}}>"{j.text}"</p>
          {j.tags?.length>0&&(
            <div style={{display:"flex",gap:5,marginTop:10,flexWrap:"wrap"}}>
              {j.tags.map(tag=><span key={tag} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:20,padding:"2px 9px",fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkLight,fontWeight:700}}>#{tag}</span>)}
            </div>
          )}
        </div>
      ))}

      {showEditor&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,18,14,0.65)",zIndex:200,display:"flex",alignItems:"center",padding:16,backdropFilter:"blur(10px)",animation:"fadeIn 0.25s ease"}}>
          <div style={{background:T.card,borderRadius:22,padding:24,width:"100%",maxWidth:480,margin:"0 auto",animation:"scaleIn 0.3s ease",maxHeight:"90vh",overflowY:"auto"}}>
            <h3 style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:400,color:T.ink,marginBottom:12}}>📓 New Entry</h3>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkMid,lineHeight:1.7,marginBottom:14,padding:"10px 14px",background:T.bg2,borderRadius:11,borderLeft:`3px solid ${T.primary}`,fontStyle:"italic"}}>"{jPrompt}"</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>Your Mood</div>
            <div style={{display:"flex",gap:5,overflowX:"auto",scrollbarWidth:"none",marginBottom:14}}>
              {MOODS_DATA.map(m=><button key={m.score} onClick={()=>setJMood(m)} style={{flexShrink:0,padding:"6px 8px",borderRadius:10,border:`1.5px solid ${jMood?.score===m.score?m.color:T.border}`,background:jMood?.score===m.score?`${m.color}12`:T.bg2,cursor:"pointer",fontSize:20}}>{m.emoji}</button>)}
            </div>
            <textarea value={jText} onChange={e=>setJText(e.target.value)} placeholder="Write freely — this is your private space..." style={{width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:13,padding:"13px 15px",fontSize:14,color:T.ink,resize:"none",outline:"none",minHeight:140,lineHeight:1.85,fontFamily:"'Fraunces',serif",fontStyle:"italic"}}/>
            <div style={{display:"flex",gap:10,marginTop:13}}>
              <button onClick={save} style={{flex:1,background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"12px",fontSize:14,fontWeight:800,color:"white",cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Save Entry ✓</button>
              <button onClick={()=>setShowEditor(false)} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:12,padding:"12px 16px",fontSize:14,color:T.inkMid,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── COMMUNITY TAB ──────────────────────────────────────────────
function CommunityTab({T,communityPosts,setCommunityPosts}){
  const [newPost,setNewPost]=useState("");
  const [showCompose,setShowCompose]=useState(false);
  const names=["Gentle Willow","Quiet River","Morning Sun","Steady Oak","Soft Breeze","Deep Root","Open Sky","Still Lake","Warm Light","Brave Leaf"];
  const post=()=>{
    if(!newPost.trim())return;
    const anon=names[Math.floor(Math.random()*names.length)];
    setCommunityPosts(p=>[{id:Date.now(),anon,text:newPost,likes:0,time:"Just now",type:"support"},...p]);
    setNewPost("");setShowCompose(false);
  };
  const typeColors={win:T.primary,support:T.accent,insight:"#5c6ea0",encouragement:T.sage};

  return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:16}}>
        <div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.ink}}>Community</h2>
          <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>Anonymous · Safe · Supportive</p>
        </div>
        <button onClick={()=>setShowCompose(true)} style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"9px 14px",color:"white",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>+ Share</button>
      </div>

      {/* Safe space notice */}
      <div style={{background:T.sageL,border:`1px solid ${T.sage}44`,borderRadius:14,padding:"10px 14px",marginBottom:14,fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkMid,lineHeight:1.6}}>
        🌿 This is a safe, anonymous space. Only positive reactions. Human moderation active. No personal information is shared.
      </div>

      {communityPosts.map((p,i)=>(
        <div key={p.id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,marginBottom:10,boxShadow:`0 2px 8px ${T.shadow}`,animation:`fadeUp 0.4s ${i*0.05}s ease both`}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:`${typeColors[p.type]||T.primary}18`,border:`1.5px solid ${typeColors[p.type]||T.primary}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🌿</div>
            <div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:700,color:T.ink}}>{p.anon}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkFaint}}>{p.time}</div>
            </div>
            <div style={{marginLeft:"auto",background:`${typeColors[p.type]||T.primary}12`,border:`1px solid ${typeColors[p.type]||T.primary}33`,borderRadius:20,padding:"2px 8px"}}>
              <span style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:typeColors[p.type]||T.primary,fontWeight:700,textTransform:"uppercase"}}>{p.type}</span>
            </div>
          </div>
          <p style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.ink,lineHeight:1.7,marginBottom:12}}>{p.text}</p>
          <div style={{display:"flex",gap:8}}>
            {["💙","🌿","✨","🤝"].map(emoji=>(
              <button key={emoji} onClick={()=>setCommunityPosts(posts=>posts.map(x=>x.id===p.id?{...x,likes:x.likes+1}:x))} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:20,padding:"5px 12px",fontSize:13,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:600,color:T.inkMid,display:"flex",alignItems:"center",gap:4}}>
                {emoji}
              </button>
            ))}
            <div style={{marginLeft:"auto",fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,display:"flex",alignItems:"center",gap:4}}>💙 {p.likes}</div>
          </div>
        </div>
      ))}

      {showCompose&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,18,14,0.65)",zIndex:200,display:"flex",alignItems:"flex-end",backdropFilter:"blur(8px)",animation:"fadeIn 0.25s ease"}}>
          <div style={{background:T.card,borderRadius:"22px 22px 0 0",padding:24,width:"100%",animation:"fadeUp 0.3s ease"}}>
            <h3 style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:400,color:T.ink,marginBottom:6}}>Share Anonymously</h3>
            <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginBottom:14}}>You'll appear as a random nature name. No personal data is shared.</p>
            <textarea value={newPost} onChange={e=>setNewPost(e.target.value)} placeholder="Share something — a win, a struggle, an insight, encouragement for others..." style={{width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:13,padding:"13px",fontSize:14,color:T.ink,resize:"none",outline:"none",minHeight:100,lineHeight:1.7,fontFamily:"'Nunito',sans-serif",marginBottom:14}}/>
            <div style={{display:"flex",gap:10}}>
              <button onClick={post} disabled={!newPost.trim()} style={{flex:1,background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"13px",color:"white",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",opacity:newPost.trim()?1:0.5}}>Post Anonymously</button>
              <button onClick={()=>setShowCompose(false)} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:12,padding:"13px 16px",color:T.inkMid,fontSize:14,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MORE TAB ────────────────────────────────────────────────────
function MoreTab({T,setTab}){
  const items=[
    {emoji:"📰",label:"Blog & Articles",sub:"Mental health writing",id:"blog"},
    {emoji:"🧪",label:"Assessments",sub:"27 clinical screenings",id:"tests"},
    {emoji:"🧮",label:"Wellness Calculators",sub:"BMI, sleep, stress, and more",id:"calculator"},
    {emoji:"🌸",label:"Wellness Space",sub:"Your safe, customisable room",id:"wellness"},
    {emoji:"👤",label:"Profile & Settings",sub:"Account, themes, privacy",id:"profile"},
  ];
  return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      <div style={{marginBottom:20}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.ink}}>More</h2>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkLight,marginTop:2}}>Tools, resources & settings</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {items.map((item,i)=>(
          <button key={item.id} onClick={()=>setTab(item.id)} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:"16px 18px",display:"flex",alignItems:"center",gap:14,cursor:"pointer",textAlign:"left",boxShadow:`0 2px 8px ${T.shadow}`,animation:`fadeUp 0.4s ${i*0.07}s ease both`,transition:"all 0.2s",fontFamily:"'Nunito',sans-serif"}}>
            <span style={{fontSize:28,flexShrink:0}}>{item.emoji}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:15,fontWeight:800,color:T.ink}}>{item.label}</div>
              <div style={{fontSize:12,color:T.inkLight,marginTop:2}}>{item.sub}</div>
            </div>
            <span style={{color:T.inkFaint,fontSize:18}}>›</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── BLOG TAB ────────────────────────────────────────────────────
function BlogTab({T,blogs,setBlogs,selectedBlog,setSelectedBlog}){
  const [showEditor,setShowEditor]=useState(false);
  const [editPost,setEditPost]=useState(null);
  const [newTitle,setNewTitle]=useState("");
  const [newContent,setNewContent]=useState("");
  const [newCat,setNewCat]=useState("Mental Health");
  const [newExcerpt,setNewExcerpt]=useState("");
  const [filter,setFilter]=useState("All");
  const cats=["All",...new Set(blogs.map(b=>b.cat))];
  const filtered=filter==="All"?blogs:blogs.filter(b=>b.cat===filter);

  const savePost=()=>{
    if(!newTitle.trim()||!newContent.trim())return;
    const p={id:editPost?editPost.id:Date.now(),cat:newCat,title:newTitle,author:"GPH Community",role:"Mental Health Team",date:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),read:Math.ceil(newContent.split(" ").length/200)+" min",icon:"📝",excerpt:newExcerpt||newContent.substring(0,120)+"...",content:newContent,tags:[newCat.toLowerCase()]};
    if(editPost)setBlogs(b=>b.map(x=>x.id===editPost.id?p:x));
    else setBlogs(b=>[p,...b]);
    setShowEditor(false);setEditPost(null);setNewTitle("");setNewContent("");setNewExcerpt("");
  };
  const del=(id)=>{setBlogs(b=>b.filter(x=>x.id!==id));if(selectedBlog?.id===id)setSelectedBlog(null);};

  if(selectedBlog)return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      <button onClick={()=>setSelectedBlog(null)} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:20,padding:"7px 16px",fontSize:12,color:T.inkMid,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700,marginBottom:18,display:"flex",alignItems:"center",gap:6}}>← Back</button>
      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.primary,textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:8}}>{selectedBlog.cat}</div>
      <h1 style={{fontFamily:"'Fraunces',serif",fontSize:26,fontWeight:500,color:T.ink,lineHeight:1.25,marginBottom:14}}>{selectedBlog.title}</h1>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18,paddingBottom:18,borderBottom:`1px solid ${T.border}`}}>
        <div style={{width:34,height:34,borderRadius:"50%",background:T.primary,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:"white",fontWeight:800}}>{selectedBlog.author[0]}</div>
        <div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:700,color:T.ink}}>{selectedBlog.author}</div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,fontStyle:"italic"}}>{selectedBlog.role} · {selectedBlog.date} · {selectedBlog.read} read</div>
        </div>
      </div>
      <div style={{fontSize:40,textAlign:"center",marginBottom:20}}>{selectedBlog.icon}</div>
      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:15,color:T.ink,lineHeight:1.85}}>
        {selectedBlog.content.split("\n\n").map((para,i)=>{
          if(para.startsWith("**")&&para.endsWith("**"))return<h3 key={i} style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:500,color:T.ink,margin:"22px 0 10px"}}>{para.replace(/\*\*/g,"")}</h3>;
          return<p key={i} style={{marginBottom:14,lineHeight:1.85}} dangerouslySetInnerHTML={{__html:para.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>")}}></p>;
        })}
      </div>
      {selectedBlog.tags?.length>0&&<div style={{display:"flex",gap:6,marginTop:20,flexWrap:"wrap",paddingTop:18,borderTop:`1px solid ${T.border}`}}>{selectedBlog.tags.map(t=><span key={t} style={{background:T.sageL,border:`1px solid ${T.sage}44`,borderRadius:20,padding:"3px 12px",fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.primary,fontWeight:700}}>#{t}</span>)}</div>}
    </div>
  );

  return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:16}}>
        <div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.ink}}>Blog & Articles</h2>
          <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>Evidence-based mental health writing</p>
        </div>
        <button onClick={()=>setShowEditor(true)} style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"9px 14px",color:"white",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>+ Write</button>
      </div>
      <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",marginBottom:16}}>
        {cats.map(cat=><button key={cat} onClick={()=>setFilter(cat)} style={{flexShrink:0,padding:"5px 14px",borderRadius:20,border:`1.5px solid ${filter===cat?T.primary:T.border}`,background:filter===cat?T.primary:T.card,color:filter===cat?"white":T.inkMid,fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:700,cursor:"pointer",transition:"all 0.2s"}}>{cat}</button>)}
      </div>
      {filtered.map((post,i)=>(
        <div key={post.id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,marginBottom:14,overflow:"hidden",boxShadow:`0 2px 10px ${T.shadow}`,animation:`fadeUp 0.4s ${i*0.06}s ease both`}}>
          <div style={{padding:18}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.primary,textTransform:"uppercase",letterSpacing:"1.5px"}}>{post.cat}</div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>{setEditPost(post);setNewTitle(post.title);setNewContent(post.content);setNewExcerpt(post.excerpt);setNewCat(post.cat);setShowEditor(true);}} style={{background:"none",border:"none",cursor:"pointer",fontSize:14,opacity:0.5}}>✏️</button>
                <button onClick={()=>del(post.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:14,opacity:0.5}}>🗑️</button>
              </div>
            </div>
            <div style={{fontSize:34,marginBottom:10}}>{post.icon}</div>
            <h3 style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:500,color:T.ink,lineHeight:1.3,marginBottom:8}}>{post.title}</h3>
            <p style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkMid,lineHeight:1.7,marginBottom:12}}>{post.excerpt}</p>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,fontStyle:"italic"}}>{post.author} · {post.date} · {post.read} read</div>
              <button onClick={()=>setSelectedBlog(post)} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:20,padding:"6px 14px",fontSize:12,color:T.inkMid,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Read →</button>
            </div>
          </div>
        </div>
      ))}

      {showEditor&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,18,14,0.65)",zIndex:200,display:"flex",alignItems:"center",padding:14,backdropFilter:"blur(10px)",animation:"fadeIn 0.25s ease",overflowY:"auto"}}>
          <div style={{background:T.card,borderRadius:20,padding:24,width:"100%",maxWidth:500,margin:"auto",animation:"scaleIn 0.3s ease"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:18}}>
              <h3 style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:400,color:T.ink}}>{editPost?"Edit Post":"Write New Post"}</h3>
              <button onClick={()=>{setShowEditor(false);setEditPost(null);}} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",color:T.inkLight}}>✕</button>
            </div>
            {[["Category",newCat,setNewCat,"e.g. Anxiety, Sleep, Burnout..."],["Title",newTitle,setNewTitle,"Article title..."],["Short excerpt",newExcerpt,setNewExcerpt,"Two sentences shown on card..."]].map(([label,val,setter,ph])=>(
              <div key={label} style={{marginBottom:12}}>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>{label}</div>
                <input value={val} onChange={e=>setter(e.target.value)} placeholder={ph} style={{width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:10,padding:"10px 13px",fontSize:13,color:T.ink,outline:"none",fontFamily:"'Nunito',sans-serif"}}/>
              </div>
            ))}
            <div style={{marginBottom:16}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>Content</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkFaint,marginBottom:6,fontStyle:"italic"}}>Use **text** for bold headings. Separate paragraphs with blank lines.</div>
              <textarea value={newContent} onChange={e=>setNewContent(e.target.value)} placeholder="Write article content..." style={{width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:12,padding:"12px 14px",fontSize:13,color:T.ink,resize:"none",outline:"none",minHeight:160,lineHeight:1.8,fontFamily:"'Nunito',sans-serif"}}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={savePost} style={{flex:1,background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"13px",color:"white",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Publish</button>
              <button onClick={()=>{setShowEditor(false);setEditPost(null);}} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:12,padding:"13px 16px",color:T.inkMid,fontSize:13,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TESTS TAB ──────────────────────────────────────────────────
function TestsTab({T,setActiveAssessment,plan}){
  const cats=[...new Set(ASSESSMENTS_FULL.map(a=>a.cat))];
  return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      <div style={{marginBottom:16}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.ink}}>Assessments</h2>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2,fontStyle:"italic"}}>{ASSESSMENTS_FULL.filter(a=>a.free).length} free · {ASSESSMENTS_FULL.length} total · Self-screening only</p>
      </div>
      {cats.map(cat=>(
        <div key={cat} style={{marginBottom:18}}>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"2px",marginBottom:10}}>{cat}</div>
          {ASSESSMENTS_FULL.filter(a=>a.cat===cat).map(a=>{
            const locked=!a.free&&plan==="free";
            return(
              <button key={a.id} onClick={()=>!locked&&setActiveAssessment(a)} style={{width:"100%",background:T.card,border:`1px solid ${locked?T.border:T.border}`,borderRadius:15,padding:"14px 16px",display:"flex",alignItems:"center",gap:12,cursor:locked?"not-allowed":"pointer",textAlign:"left",marginBottom:8,boxShadow:`0 1px 6px ${T.shadow}`,opacity:locked?0.65:1,fontFamily:"'Nunito',sans-serif",transition:"all 0.2s"}}>
                <span style={{fontSize:26,flexShrink:0}}>{a.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:800,color:T.ink}}>{a.name}</div>
                  <div style={{fontSize:11,color:T.inkLight,marginTop:1}}>{a.q.length} questions · {a.cat}</div>
                </div>
                <div style={{fontSize:12,fontWeight:800,color:a.free?T.primary:T.gold,flexShrink:0}}>{a.free?"Start →":"✦ PRO"}</div>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ─── CALCULATOR TAB ─────────────────────────────────────────────
function CalculatorTab({T}){
  const [active,setActive]=useState("bmi");
  const [height,setHeight]=useState("170");
  const [weight,setWeight]=useState("70");
  const [age,setAge]=useState("28");
  const [sleepHr,setSleepHr]=useState("23");
  const [sleepMin,setSleepMin]=useState("30");
  const [wakeHr,setWakeHr]=useState("7");
  const [water,setWater]=useState("70");

  const bmi=(parseFloat(weight)/((parseFloat(height)/100)**2)).toFixed(1);
  const bmiCat=bmi<18.5?"Underweight":bmi<25?"Healthy weight":bmi<30?"Overweight":"Obese";
  const bmiCol=bmi<18.5?"#3498db":bmi<25?T.primary:bmi<30?T.gold:T.accent;

  const bmr=Math.round(10*parseFloat(weight)+6.25*parseFloat(height)-5*parseFloat(age)+5);
  const waterMl=Math.round(parseFloat(water)*35);

  const sleepWakeTime=(sh,sm,wh)=>{
    const cycles=[{cycles:6,hrs:9},{cycles:5,hrs:7.5},{cycles:4,hrs:6}];
    return cycles.map(c=>{
      const bedH=parseInt(wh)-c.hrs;
      const hour=((bedH%24)+24)%24;
      return `${Math.floor(hour)}:${String(Math.round((hour%1)*60)).padStart(2,"0")}`;
    });
  };
  const wakeTimes=sleepWakeTime(sleepHr,sleepMin,wakeHr);

  const CALCS=[["bmi","⚖️","BMI"],["bmr","🔥","BMR"],["water","💧","Water"],["sleep","😴","Sleep"]];

  const inp2={width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:10,padding:"11px 14px",fontSize:15,color:T.ink,outline:"none",fontFamily:"'Nunito',sans-serif",fontWeight:600};

  return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      <div style={{marginBottom:16}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.ink}}>Wellness Calculators</h2>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>All results sync with your health dashboard</p>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {CALCS.map(([id,icon,label])=>(
          <button key={id} onClick={()=>setActive(id)} style={{flex:1,padding:"10px 6px",borderRadius:14,border:`1.5px solid ${active===id?T.primary:T.border}`,background:active===id?`${T.primary}15`:T.card,color:active===id?T.primary:T.inkMid,fontSize:11,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",display:"flex",flexDirection:"column",alignItems:"center",gap:3,transition:"all 0.2s"}}>
            <span style={{fontSize:20}}>{icon}</span>{label}
          </button>
        ))}
      </div>

      {active==="bmi"&&(
        <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
          <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:20,boxShadow:`0 2px 10px ${T.shadow}`}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Body Mass Index</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              <div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:6}}>Height (cm)</div><input style={inp2} type="number" value={height} onChange={e=>setHeight(e.target.value)}/></div>
              <div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:6}}>Weight (kg)</div><input style={inp2} type="number" value={weight} onChange={e=>setWeight(e.target.value)}/></div>
            </div>
            <div style={{background:`${bmiCol}12`,border:`1.5px solid ${bmiCol}44`,borderRadius:16,padding:20,textAlign:"center"}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:52,fontWeight:800,color:bmiCol,lineHeight:1}}>{bmi}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:700,color:bmiCol,marginTop:6}}>{bmiCat}</div>
            </div>
            <div style={{height:8,background:T.bg3,borderRadius:4,marginTop:14,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",left:0,top:0,height:"100%",width:"25%",background:"#3498db",borderRadius:"4px 0 0 4px"}}/>
              <div style={{position:"absolute",left:"25%",top:0,height:"100%",width:"22.5%",background:T.primary}}/>
              <div style={{position:"absolute",left:"47.5%",top:0,height:"100%",width:"17.5%",background:T.gold}}/>
              <div style={{position:"absolute",left:"65%",top:0,height:"100%",width:"35%",background:T.accent,borderRadius:"0 4px 4px 0"}}/>
              <div style={{position:"absolute",top:0,height:"100%",width:3,background:"white",borderRadius:2,left:`${Math.min(Math.max(((bmi-15)/25)*100,0),100)}%`,transform:"translateX(-50%)"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
              {["15","18.5","25","30","40"].map(v=><span key={v} style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:T.inkFaint}}>{v}</span>)}
            </div>
          </div>
        </div>
      )}

      {active==="bmr"&&(
        <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
          <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:20,boxShadow:`0 2px 10px ${T.shadow}`}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Basal Metabolic Rate</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
              <div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:6}}>Height (cm)</div><input style={inp2} type="number" value={height} onChange={e=>setHeight(e.target.value)}/></div>
              <div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:6}}>Weight (kg)</div><input style={inp2} type="number" value={weight} onChange={e=>setWeight(e.target.value)}/></div>
              <div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:6}}>Age</div><input style={inp2} type="number" value={age} onChange={e=>setAge(e.target.value)}/></div>
            </div>
            <div style={{background:`${T.accent}12`,border:`1.5px solid ${T.accent}44`,borderRadius:16,padding:20,textAlign:"center",marginBottom:12}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:52,fontWeight:800,color:T.accent,lineHeight:1}}>{bmr}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkLight,marginTop:6}}>calories burned at rest</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {[["Sedentary",Math.round(bmr*1.2)],["Light activity",Math.round(bmr*1.375)],["Moderate",Math.round(bmr*1.55)],["Very active",Math.round(bmr*1.725)]].map(([l,v])=>(
                <div key={l} style={{background:T.bg2,borderRadius:12,padding:"10px 12px"}}>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkLight,marginBottom:2}}>{l}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:16,fontWeight:800,color:T.ink}}>{v} kcal</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {active==="water"&&(
        <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
          <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:20,boxShadow:`0 2px 10px ${T.shadow}`}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Daily Water Intake</div>
            <div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:6}}>Weight (kg)</div><input style={{...inp2,marginBottom:14}} type="number" value={water} onChange={e=>setWater(e.target.value)}/></div>
            <div style={{background:`${"#3498db"}12`,border:`1.5px solid ${"#3498db"}44`,borderRadius:16,padding:20,textAlign:"center"}}>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:52,fontWeight:800,color:"#3498db",lineHeight:1}}>{waterMl}ml</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.inkLight,marginTop:6}}>{(waterMl/250).toFixed(0)} glasses per day</div>
            </div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:12,lineHeight:1.6,fontStyle:"italic",textAlign:"center"}}>Based on 35ml per kg of body weight. Increase by 500ml on exercise days.</div>
          </div>
        </div>
      )}

      {active==="sleep"&&(
        <div style={{display:"flex",flexDirection:"column",gap:12,animation:"fadeIn 0.3s ease"}}>
          <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:20,boxShadow:`0 2px 10px ${T.shadow}`}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Sleep Cycle Calculator</div>
            <div><div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginBottom:6}}>Wake-up time (hour, 24h)</div><input style={{...inp2,marginBottom:14}} type="number" value={wakeHr} onChange={e=>setWakeHr(e.target.value)} min="0" max="23"/></div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:700,color:T.ink,marginBottom:10}}>Optimal bedtimes (complete sleep cycles):</div>
            {wakeTimes.map((t,i)=>(
              <div key={i} style={{background:`${"#5c6ea0"}10`,border:`1px solid ${"#5c6ea0"}33`,borderRadius:12,padding:"12px 16px",marginBottom:8,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:15,fontWeight:800,color:"#5c6ea0"}}>{t}</div>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:1}}>{6-i} cycles · {(6-i)*1.5} hours</div>
                </div>
                <span style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkFaint}}>{i===0?"🌟 Ideal":i===1?"✓ Good":"Min"}</span>
              </div>
            ))}
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkFaint,marginTop:8,fontStyle:"italic"}}>Add 15 minutes to fall asleep. One sleep cycle ≈ 90 minutes.</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── WELLNESS SPACE TAB ─────────────────────────────────────────
function WellnessSpaceTab({T}){
  const [activeRoom,setActiveRoom]=useState("safe");
  const [bgColor,setBgColor]=useState(T.sageL);
  const [note,setNote]=useState("");
  const [notes,setNotes]=useState(["Feeling more grounded today 🌿","The breathing exercise really helped this morning"]);

  const ROOMS=[
    {id:"safe",name:"Safe Place",icon:"🏡",desc:"Your sanctuary"},
    {id:"garden",name:"Gratitude Garden",icon:"🌸",desc:"What you're grateful for"},
    {id:"proud",name:"Proud Wall",icon:"🌻",desc:"Your achievements"},
    {id:"calm",name:"Calm Room",icon:"🌊",desc:"Peace and stillness"},
    {id:"treasure",name:"Treasure Box",icon:"💎",desc:"What matters most"},
  ];

  return(
    <div style={{height:"100%",overflowY:"auto",padding:16}}>
      <div style={{marginBottom:16}}>
        <h2 style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.ink}}>Wellness Space</h2>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>Your personalised emotional sanctuary</p>
      </div>
      {/* Room selector */}
      <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none",marginBottom:16}}>
        {ROOMS.map(r=>(
          <button key={r.id} onClick={()=>setActiveRoom(r.id)} style={{flexShrink:0,padding:"8px 12px",borderRadius:16,border:`1.5px solid ${activeRoom===r.id?T.primary:T.border}`,background:activeRoom===r.id?`${T.primary}15`:T.card,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,minWidth:70,transition:"all 0.2s"}}>
            <span style={{fontSize:22}}>{r.icon}</span>
            <span style={{fontFamily:"'Nunito',sans-serif",fontSize:9,fontWeight:700,color:activeRoom===r.id?T.primary:T.inkLight,textAlign:"center",lineHeight:1.3}}>{r.name}</span>
          </button>
        ))}
      </div>

      {/* Active room */}
      <div style={{background:`linear-gradient(135deg,${bgColor},${T.card})`,border:`1px solid ${T.border}`,borderRadius:22,padding:22,marginBottom:14,minHeight:200,boxShadow:`0 4px 20px ${T.shadow}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:400,color:T.ink}}>{ROOMS.find(r=>r.id===activeRoom)?.icon} {ROOMS.find(r=>r.id===activeRoom)?.name}</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>{ROOMS.find(r=>r.id===activeRoom)?.desc}</div>
          </div>
          <div style={{display:"flex",gap:6}}>
            {[T.sageL,T.accentL,T.goldL,"#dce8f5","#f5e8f5"].map(c=>(
              <button key={c} onClick={()=>setBgColor(c)} style={{width:22,height:22,borderRadius:"50%",background:c,border:`2px solid ${bgColor===c?T.ink:T.border}`,cursor:"pointer",transition:"all 0.15s"}}/>
            ))}
          </div>
        </div>
        {/* Notes */}
        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
          {notes.map((n,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.7)",borderRadius:12,padding:"10px 14px",fontFamily:"'Fraunces',serif",fontSize:13,color:T.inkMid,fontStyle:"italic",display:"flex",justifyContent:"space-between",gap:8}}>
              <span>{n}</span>
              <button onClick={()=>setNotes(ns=>ns.filter((_,j)=>j!==i))} style={{background:"none",border:"none",color:T.inkFaint,cursor:"pointer",fontSize:14,flexShrink:0}}>✕</button>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:8}}>
          <input value={note} onChange={e=>setNote(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&note.trim()){setNotes(n=>[...n,note.trim()]);setNote("");}}} placeholder="Add a note, thought, or affirmation..." style={{flex:1,background:"rgba(255,255,255,0.7)",border:`1px solid ${T.border}`,borderRadius:10,padding:"9px 12px",fontSize:13,color:T.ink,outline:"none",fontFamily:"'Nunito',sans-serif"}}/>
          <button onClick={()=>{if(note.trim()){setNotes(n=>[...n,note.trim()]);setNote("");}}} style={{background:T.primary,border:"none",borderRadius:10,padding:"9px 14px",color:"white",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Add</button>
        </div>
      </div>

      {/* Customisation options */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:16,boxShadow:`0 2px 8px ${T.shadow}`}}>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>Customise Your Space</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {[["🎵","Background music"],["🌸","Decorations"],["🐾","Companion pet"],["✨","Mood stickers"],["🌿","Plants & nature"],["🕯️","Ambiance"]].map(([icon,label])=>(
            <button key={label} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:12,padding:"10px 12px",display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontFamily:"'Nunito',sans-serif",transition:"all 0.2s",textAlign:"left"}}>
              <span style={{fontSize:18}}>{icon}</span>
              <span style={{fontSize:12,fontWeight:600,color:T.inkMid}}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE TAB ────────────────────────────────────────────────
function ProfileTab({T,user,plan,setPlan,onLogout,onAdmin,themeKey,setThemeKey,darkMode,setDarkMode}){
  const [notif,setNotif]=useState(true);
  const [reminder,setReminder]=useState(true);
  const [pin,setPin]=useState(false);

  const tog=(v,f)=>(
    <div onClick={()=>f(!v)} style={{width:46,height:26,background:v?T.primary:T.bg3,borderRadius:13,cursor:"pointer",position:"relative",transition:"background 0.25s",flexShrink:0}}>
      <div style={{width:20,height:20,borderRadius:"50%",background:"white",position:"absolute",top:3,left:v?23:3,transition:"left 0.25s",boxShadow:`0 1px 5px ${T.shadow}`}}/>
    </div>
  );

  const THEME_OPTIONS=[
    {key:"forest",name:"Forest",primary:"#2d5a3d"},
    {key:"ocean",name:"Ocean",primary:"#1a5276"},
    {key:"rose",name:"Rose",primary:"#8b3a52"},
  ];

  return(
    <div style={{height:"100%",overflowY:"auto",padding:16,display:"flex",flexDirection:"column",gap:13}}>
      {/* Profile card */}
      <div style={{background:`linear-gradient(135deg,${T.sageL},${T.bg2})`,border:`1px solid ${T.sage}33`,borderRadius:22,padding:20}}>
        <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:14}}>
          <div style={{width:60,height:60,borderRadius:"50%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:800,color:"white",flexShrink:0,boxShadow:`0 4px 16px ${T.primary}35`}}>{user?.initials}</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:18,fontWeight:800,color:T.ink}}>{user?.name}</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>{user?.email||"info@gphcommunity.com"}</div>
            <div style={{display:"inline-flex",alignItems:"center",gap:5,marginTop:8,background:plan==="premium"?T.goldL:T.bg2,border:`1px solid ${plan==="premium"?T.gold+"44":T.border}`,borderRadius:20,padding:"2px 10px"}}>
              <span style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:plan==="premium"?T.gold:T.inkLight,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.5px"}}>{plan==="premium"?"✦ Premium":"Free Plan"}</span>
            </div>
          </div>
          <button onClick={onAdmin} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"7px 12px",fontSize:11,color:T.inkMid,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Admin</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {[["🔥","Streak","19d"],["📓","Entries","12"],["😊","Avg Mood","7.1"]].map(([icon,l,v])=>(
            <div key={l} style={{background:"rgba(255,255,255,0.6)",borderRadius:12,padding:"10px",textAlign:"center"}}>
              <div style={{fontSize:16,marginBottom:2}}>{icon}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:15,fontWeight:800,color:T.ink}}>{v}</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:T.inkLight,textTransform:"uppercase",letterSpacing:"0.5px"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Upgrade */}
      {plan==="free"&&(
        <div style={{background:`linear-gradient(135deg,${T.accentL},${T.goldL})`,border:`1px solid ${T.accent}33`,borderRadius:20,padding:20}}>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:400,color:T.ink,marginBottom:6}}>Unlock Premium</div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkMid,lineHeight:1.7,marginBottom:14}}>Voice therapy · All assessments · Health tracker · Emotional Twin · PDF reports · CBT programmes · Unlimited AI</div>
          <div style={{display:"flex",alignItems:"baseline",gap:6,marginBottom:14}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:28,fontWeight:800,color:T.ink}}>£9.99</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkLight}}>/month</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.accent,fontWeight:700,marginLeft:8}}>Save 30% annually</div>
          </div>
          <button onClick={()=>setPlan("premium")} style={{width:"100%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:13,padding:"13px",color:"white",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",boxShadow:`0 4px 16px ${T.primary}35`}}>Upgrade Now →</button>
        </div>
      )}

      {/* Themes */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,overflow:"hidden",boxShadow:`0 2px 8px ${T.shadow}`}}>
        <div style={{padding:"10px 18px",borderBottom:`1px solid ${T.border}`,fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1.5px"}}>Colour Theme</div>
        <div style={{padding:"14px 18px",display:"flex",gap:10,flexWrap:"wrap"}}>
          {THEME_OPTIONS.map(t=>(
            <button key={t.key} onClick={()=>setThemeKey(t.key)} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 14px",borderRadius:12,border:`2px solid ${themeKey===t.key?t.primary:T.border}`,background:themeKey===t.key?`${t.primary}12`:T.bg2,cursor:"pointer",fontFamily:"'Nunito',sans-serif",transition:"all 0.2s"}}>
              <div style={{width:16,height:16,borderRadius:"50%",background:t.primary}}/>
              <span style={{fontSize:12,fontWeight:700,color:themeKey===t.key?t.primary:T.inkMid}}>{t.name}</span>
            </button>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 18px",borderTop:`1px solid ${T.border}`}}>
          <span style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.inkMid}}>{darkMode?"🌙 Dark Mode":"☀️ Light Mode"}</span>
          {tog(darkMode,setDarkMode)}
        </div>
      </div>

      {/* Preferences */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,overflow:"hidden",boxShadow:`0 2px 8px ${T.shadow}`}}>
        <div style={{padding:"10px 18px",borderBottom:`1px solid ${T.border}`,fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1.5px"}}>Preferences</div>
        {[["Daily wellness reminder",notif,setNotif],["Weekly mood report",reminder,setReminder],["PIN lock & biometrics",pin,setPin]].map(([l,v,f])=>(
          <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 18px",borderBottom:`1px solid ${T.bg3}`}}>
            <span style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.inkMid}}>{l}</span>
            {tog(v,f)}
          </div>
        ))}
      </div>

      {/* Legal */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,overflow:"hidden",boxShadow:`0 2px 8px ${T.shadow}`}}>
        <div style={{padding:"10px 18px",borderBottom:`1px solid ${T.border}`,fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1.5px"}}>Legal & Privacy</div>
        {["Privacy Policy (GDPR)","Terms & Conditions","Medical Disclaimer","Data Export","Contact Support","Delete My Account"].map((l,i)=>(
          <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 18px",borderBottom:i<5?`1px solid ${T.bg3}`:"none",cursor:"pointer"}}>
            <span style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:i===5?T.accent:T.inkMid}}>{l}</span>
            {i===4?<span style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkFaint}}>info@gphcommunity.com</span>:<span style={{color:T.inkFaint,fontSize:16}}>›</span>}
          </div>
        ))}
      </div>

      <button onClick={onLogout} style={{background:T.accentL,border:`1px solid ${T.accent}44`,borderRadius:14,padding:"14px",color:T.accent,fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Sign Out</button>
      <div style={{textAlign:"center",fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkFaint,lineHeight:1.8,paddingBottom:8}}>Global Public Health v4.0 · GPH Community Ltd · info@gphcommunity.com<br/>GDPR Compliant · Not a medical service<br/>Crisis: 116 123 · SHOUT: 85258 · Emergency: 999</div>
    </div>
  );
}

// ─── ASSESSMENT MODAL ────────────────────────────────────────────
function AssessmentModal({T,a,onClose}){
  const [step,setStep]=useState(-1);
  const [answers,setAnswers]=useState([]);
  const total=answers.reduce((x,y)=>x+y,0);
  const pct=Math.round((total/a.max)*100);
  const severity=pct<=20?"Minimal":pct<=40?"Mild":pct<=60?"Moderate":pct<=80?"Moderately high":"High";
  const sevCol=pct<=20?T.primary:pct<=40?T.gold:pct<=60?T.accent:"#c0392b";

  if(step===-1)return(
    <div style={{position:"fixed",inset:0,background:"rgba(20,18,14,0.7)",zIndex:300,display:"flex",alignItems:"center",padding:18,backdropFilter:"blur(10px)",animation:"fadeIn 0.25s ease"}}>
      <div style={{background:T.card,borderRadius:22,padding:26,width:"100%",maxWidth:440,margin:"0 auto",animation:"scaleIn 0.3s ease",boxShadow:`0 16px 48px rgba(0,0,0,0.25)`}}>
        <div style={{fontSize:42,marginBottom:14}}>{a.icon}</div>
        <h3 style={{fontFamily:"'Fraunces',serif",fontSize:24,fontWeight:400,color:T.ink,marginBottom:8}}>{a.name}</h3>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.inkMid,lineHeight:1.7,marginBottom:14}}>{a.q.length} questions · 3–5 minutes · Answer honestly</p>
        <div style={{background:T.goldL,border:`1px solid ${T.gold}33`,borderRadius:12,padding:"10px 14px",marginBottom:20,fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkMid,fontStyle:"italic",lineHeight:1.65}}>⚠️ This is a self-screening tool only — not a clinical diagnosis. Always speak with a qualified professional if concerned.</div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>{setStep(0);setAnswers([]);}} style={{flex:1,background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"13px",fontSize:14,fontWeight:800,color:"white",cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Begin</button>
          <button onClick={onClose} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:12,padding:"13px 16px",fontSize:14,color:T.inkMid,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Cancel</button>
        </div>
      </div>
    </div>
  );

  if(step<a.q.length)return(
    <div style={{position:"fixed",inset:0,background:"rgba(20,18,14,0.7)",zIndex:300,display:"flex",flexDirection:"column",padding:16,backdropFilter:"blur(10px)",animation:"fadeIn 0.25s ease"}}>
      <div style={{background:T.card,borderRadius:22,padding:24,width:"100%",maxWidth:440,margin:"auto",animation:"scaleIn 0.3s ease",boxShadow:`0 16px 48px rgba(0,0,0,0.25)`}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,fontWeight:600}}>Q{step+1} / {a.q.length}</div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.primary,fontWeight:800}}>{Math.round((step/a.q.length)*100)}%</div>
        </div>
        <div style={{height:5,background:T.bg3,borderRadius:3,marginBottom:20,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${(step/a.q.length)*100}%`,background:`linear-gradient(90deg,${T.primary},${T.primaryL})`,borderRadius:3,transition:"width 0.3s"}}/>
        </div>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:15,fontWeight:600,color:T.ink,lineHeight:1.65,marginBottom:20}}>{a.q[step]}</p>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {a.scale.map((label,i)=>(
            <button key={i} onClick={()=>{const na=[...answers,i];setAnswers(na);if(step+1>=a.q.length)setStep(a.q.length);else setStep(step+1);}} style={{padding:"12px 16px",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:12,color:T.ink,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"'Nunito',sans-serif",textAlign:"left",display:"flex",alignItems:"center",gap:10,transition:"all 0.15s"}}>
              <div style={{width:22,height:22,borderRadius:"50%",border:`1.5px solid ${T.sage}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:T.primary,fontWeight:800,flexShrink:0}}>{i}</div>
              {label}
            </button>
          ))}
        </div>
        <button onClick={onClose} style={{marginTop:14,width:"100%",background:T.bg2,border:`1px solid ${T.border}`,borderRadius:12,padding:"10px",fontSize:12,color:T.inkLight,cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Exit</button>
      </div>
    </div>
  );

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(20,18,14,0.7)",zIndex:300,display:"flex",alignItems:"center",padding:18,backdropFilter:"blur(10px)",animation:"fadeIn 0.25s ease"}}>
      <div style={{background:T.card,borderRadius:22,padding:26,width:"100%",maxWidth:440,margin:"0 auto",animation:"scaleIn 0.3s ease",boxShadow:`0 16px 48px rgba(0,0,0,0.25)`}}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:44,marginBottom:12}}>{a.icon}</div>
          <h3 style={{fontFamily:"'Fraunces',serif",fontSize:24,fontWeight:400,color:T.ink,marginBottom:4}}>{a.name}</h3>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,fontStyle:"italic"}}>Your results</div>
        </div>
        <div style={{background:`${sevCol}10`,border:`1.5px solid ${sevCol}44`,borderRadius:18,padding:22,textAlign:"center",marginBottom:18}}>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:54,fontWeight:900,color:sevCol,lineHeight:1}}>{total}</div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>Score / {a.max}</div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:20,color:sevCol,fontWeight:500}}>{severity}</div>
        </div>
        <div style={{background:T.goldL,borderRadius:13,padding:"12px 16px",marginBottom:18,fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkMid,fontStyle:"italic",lineHeight:1.7}}>Self-screening only. If you're concerned about your score, please speak with a GP or mental health professional.</div>
        <button onClick={onClose} style={{width:"100%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"13px",color:"white",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Done</button>
      </div>
    </div>
  );
}

// ─── BREATHING OVERLAY ───────────────────────────────────────────
function BreathingOverlay({T,onClose}){
  const phases=[{label:"Breathe In",dur:4},{label:"Hold",dur:4},{label:"Breathe Out",dur:4},{label:"Hold",dur:4}];
  const [pIdx,setPIdx]=useState(0);
  const [count,setCount]=useState(4);
  const [cycles,setCycles]=useState(0);
  const timer=useRef(null);

  useEffect(()=>{
    let c=phases[pIdx].dur;setCount(c);
    timer.current=setInterval(()=>{c--;setCount(c);if(c<=0){clearInterval(timer.current);const n=(pIdx+1)%4;if(n===0)setCycles(cc=>cc+1);setPIdx(n);}},1000);
    return()=>clearInterval(timer.current);
  },[pIdx]);

  const expanding=pIdx===0;

  return(
    <div style={{position:"fixed",inset:0,background:`radial-gradient(ellipse at center,${T.sageL} 0%,${T.bg} 100%)`,zIndex:500,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:28,animation:"fadeIn 0.4s ease"}}>
      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,textTransform:"uppercase",letterSpacing:"2px",marginBottom:32,fontWeight:700}}>Box Breathing · Cycle {Math.min(cycles+1,4)} / 4</div>
      <div style={{position:"relative",marginBottom:38}}>
        {[1,0.78,0.56].map((s,i)=><div key={i} style={{position:"absolute",inset:0,borderRadius:"50%",border:`1.5px solid ${T.sage}`,opacity:0.2+i*0.05,transform:`scale(${s})`}}/>)}
        <div style={{width:160,height:160,borderRadius:"50%",background:`linear-gradient(135deg,${T.sageL},${T.primary}20)`,border:`2.5px solid ${T.sage}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",transition:"transform 4s ease-in-out",transform:expanding?"scale(1.55)":"scale(1)",boxShadow:`0 8px 40px ${T.primary}25`}}>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:54,fontWeight:200,color:T.primary,lineHeight:1}}>{count}</div>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.moss,fontWeight:700,marginTop:4}}>{phases[pIdx].label}</div>
        </div>
      </div>
      <div style={{width:180,height:5,background:T.bg3,borderRadius:3,marginBottom:38,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${((phases[pIdx].dur-count)/phases[pIdx].dur)*100}%`,background:`linear-gradient(90deg,${T.primary},${T.primaryL})`,borderRadius:3,transition:"width 1s linear"}}/>
      </div>
      <p style={{fontFamily:"'Fraunces',serif",fontSize:15,color:T.inkMid,fontStyle:"italic",marginBottom:32,textAlign:"center",maxWidth:230,lineHeight:1.75}}>Let your body lead. Your breath already knows the way.</p>
      <button onClick={onClose} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:20,padding:"12px 30px",color:T.inkMid,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",boxShadow:`0 2px 10px ${T.shadow}`}}>I'm ready to stop</button>
    </div>
  );
}

// ─── CRISIS OVERLAY ──────────────────────────────────────────────
function CrisisOverlay({T,onClose}){
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(20,14,10,0.82)",zIndex:600,display:"flex",alignItems:"center",justifyContent:"center",padding:18,backdropFilter:"blur(12px)",animation:"fadeIn 0.3s ease"}}>
      <div style={{background:T.card,border:`1.5px solid ${T.accent}44`,borderRadius:24,padding:28,maxWidth:380,width:"100%",animation:"scaleIn 0.3s ease",boxShadow:`0 16px 48px rgba(0,0,0,0.3)`}}>
        <div style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:400,color:T.accent,marginBottom:10}}>You're not alone.</div>
        <p style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:T.inkMid,lineHeight:1.8,marginBottom:20,fontStyle:"italic"}}>Whatever you're going through, please reach out to a real person. Help is available free, 24 hours, every day.</p>
        {[["Samaritans","116 123","Free · 24/7 · Confidential"],["Crisis Text (SHOUT)","Text SHOUT to 85258","Free · 24/7"],["PAPYRUS (under 35)","0800 068 4141","Suicide prevention"],["Emergency","999","Immediate danger"]].map(([n,num,note])=>(
          <div key={n} style={{background:T.bg2,border:`1px solid ${T.accent}22`,borderRadius:12,padding:"12px 16px",marginBottom:8}}>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.accent,marginBottom:2}}>{n}</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:19,fontWeight:800,color:T.ink}}>{num}</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,fontStyle:"italic",marginTop:1}}>{note}</div>
          </div>
        ))}
        <button onClick={onClose} style={{width:"100%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"13px",color:"white",fontSize:14,fontWeight:800,cursor:"pointer",marginTop:12,fontFamily:"'Nunito',sans-serif",boxShadow:`0 4px 16px ${T.primary}40`}}>I'm safe — return to app</button>
      </div>
    </div>
  );
}

// ─── ADMIN PANEL ────────────────────────────────────────────────
function AdminPanel({T,user,tab,setTab,onLogout,onBack}){
  const [users,setUsers]=useState(ADMIN_USERS);
  const [personas,setPersonas]=useState(PERSONAS);
  const [editPersona,setEditPersona]=useState(null);
  const [editPrompt,setEditPrompt]=useState("");
  const [features,setFeatures]=useState({breathing:true,grounding:true,gratitude:true,cbt:true,voice:true,wearables:true,therapist:true,couples:false,family:true,community:false,blog:true,calculators:true,wellnessSpace:true});
  const [prices,setPrices]=useState({free:"0",plus:"9.99",premium:"19.99",corporate:"8"});
  const [announcement,setAnnouncement]=useState("");
  const [editBlog,setEditBlog]=useState(false);

  const flagged=users.filter(u=>u.crisis);
  const avg=(SAMPLE_WEEK.reduce((a,b)=>a+b.mood,0)/SAMPLE_WEEK.length).toFixed(1);

  const TABS=[
    {id:"dashboard",icon:"📊",label:"Dashboard"},
    {id:"users",icon:"👥",label:"Users"},
    {id:"analytics",icon:"📈",label:"Analytics"},
    {id:"blog",icon:"📰",label:"Blog"},
    {id:"ai",icon:"🤖",label:"AI Personas"},
    {id:"features",icon:"⚙️",label:"Features"},
    {id:"plans",icon:"💳",label:"Plans"},
    {id:"legal",icon:"📜",label:"Legal"},
  ];

  const tog=(key)=>(
    <div onClick={()=>setFeatures(f=>({...f,[key]:!f[key]}))} style={{width:46,height:26,background:features[key]?T.primary:T.bg3,borderRadius:13,cursor:"pointer",position:"relative",transition:"background 0.25s"}}>
      <div style={{width:20,height:20,borderRadius:"50%",background:"white",position:"absolute",top:3,left:features[key]?23:3,transition:"left 0.25s",boxShadow:`0 1px 4px ${T.shadow}`}}/>
    </div>
  );

  return(
    <div style={{display:"flex",height:"100vh",background:T.bg2,fontFamily:"'Nunito',sans-serif",color:T.ink,overflow:"hidden"}}>
      {/* Sidebar */}
      <div style={{width:220,background:T.card,borderRight:`1px solid ${T.border}`,display:"flex",flexDirection:"column",boxShadow:`2px 0 8px ${T.shadow}`}}>
        <div style={{padding:"20px 16px 16px",borderBottom:`1px solid ${T.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:32,height:32,background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width={16} height={16} viewBox="0 0 48 48" fill="none"><path d="M24 4C24 4 9 17 9 27C9 37 24 45 24 45C24 45 39 37 39 27C39 17 24 4 24 4Z" fill="white" opacity={0.9}/></svg>
            </div>
            <div>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:16,color:T.ink}}>Global Public Health</div>
              <div style={{fontSize:9,color:T.accent,fontWeight:800,textTransform:"uppercase",letterSpacing:"1.5px"}}>Admin Panel</div>
            </div>
          </div>
        </div>
        <div style={{flex:1,padding:"10px 8px",overflowY:"auto"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 12px",background:tab===t.id?`${T.primary}12`:"transparent",border:`1px solid ${tab===t.id?T.primary+"33":"transparent"}`,borderRadius:12,cursor:"pointer",color:tab===t.id?T.primary:T.inkMid,fontSize:13,fontWeight:tab===t.id?800:600,textAlign:"left",marginBottom:2,fontFamily:"'Nunito',sans-serif",transition:"all 0.2s"}}>
              <span style={{fontSize:15}}>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
        <div style={{padding:"12px 8px",borderTop:`1px solid ${T.border}`,display:"flex",flexDirection:"column",gap:6}}>
          <button onClick={onBack} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:10,padding:"8px",color:T.inkMid,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",textAlign:"center"}}>← User App</button>
          <button onClick={onLogout} style={{background:T.accentL,border:`1px solid ${T.accent}33`,borderRadius:10,padding:"8px",color:T.accent,fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",textAlign:"center"}}>Sign Out</button>
        </div>
      </div>

      {/* Main */}
      <div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column"}}>
        <div style={{background:T.card,borderBottom:`1px solid ${T.border}`,padding:"0 22px",height:54,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,boxShadow:`0 1px 8px ${T.shadow}`}}>
          <div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:20,color:T.ink,textTransform:"capitalize"}}>{tab}</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight}}>GPH Control Centre · info@gphcommunity.com</div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            {flagged.length>0&&<div style={{background:T.accentL,border:`1px solid ${T.accent}44`,borderRadius:20,padding:"3px 12px",fontSize:11,color:T.accent,fontWeight:800}}>⚠️ {flagged.length} crisis</div>}
            <div style={{width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"white"}}>{user?.initials}</div>
          </div>
        </div>

        <div style={{flex:1,overflowY:"auto",padding:20}}>
          {/* DASHBOARD */}
          {tab==="dashboard"&&(
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
                {[["👥","Total Users",users.length,"↑ 2 this week"],["✨","Premium",users.filter(u=>u.plan==="premium").length,"Subscribers"],["😊","Avg Mood",avg+"/10","7-day platform"],["⚠️","Crisis Flags",flagged.length,flagged.length?"Needs attention":"All clear"]].map(([icon,l,v,sub])=>(
                  <div key={l} style={{background:T.card,border:`1px solid ${l==="Crisis Flags"&&flagged.length?T.accent+"44":T.border}`,borderRadius:16,padding:20,boxShadow:`0 2px 8px ${T.shadow}`}}>
                    <div style={{fontSize:22,marginBottom:8}}>{icon}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:26,fontWeight:900,color:l==="Crisis Flags"&&flagged.length?T.accent:T.ink}}>{v}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:2}}>{l}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkFaint,fontStyle:"italic",marginTop:1}}>{sub}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:12}}>
                <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:20,boxShadow:`0 2px 8px ${T.shadow}`}}>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Platform Mood (7-day)</div>
                  <div style={{display:"flex",alignItems:"flex-end",gap:8,height:80}}>
                    {[6.2,6.8,5.9,7.1,6.5,7.8,7.2].map((v,i)=>(
                      <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:9,color:T.inkLight}}>{v}</div>
                        <div style={{width:"100%",borderRadius:"3px 3px 0 0",background:v>=7?T.primary:v>=6?T.gold:T.accent,height:`${(v/10)*68}px`,minHeight:4}}/>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:8,color:T.inkFaint}}>{"MTWTFSS"[i]}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 8px ${T.shadow}`}}>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>Plan Split</div>
                  {[["Free",2,"#aaa"],["Premium",3,T.primary]].map(([l,v,c])=>(
                    <div key={l} style={{marginBottom:12}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkMid}}>{l}</div>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:700,color:c}}>{v}</div>
                      </div>
                      <div style={{height:6,background:T.bg3,borderRadius:3}}>
                        <div style={{height:"100%",width:`${(v/users.length)*100}%`,background:c,borderRadius:3}}/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {flagged.length>0&&(
                <div style={{background:T.accentL,border:`1.5px solid ${T.accent}44`,borderRadius:18,padding:18}}>
                  <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:800,color:T.accent,marginBottom:12}}>🌿 Crisis Flags — Review Needed</div>
                  {flagged.map(u=>(
                    <div key={u.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:`1px solid ${T.accent}22`}}>
                      <div style={{width:36,height:36,borderRadius:"50%",background:`${T.accent}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:T.accent}}>{u.name[0]}</div>
                      <div style={{flex:1}}>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:700,color:T.ink}}>{u.name}</div>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight}}>Avg mood: {u.moodAvg}/10 · {u.lastSeen}</div>
                      </div>
                      <button style={{background:T.primary,border:"none",borderRadius:10,padding:"7px 14px",color:"white",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Reach Out</button>
                    </div>
                  ))}
                </div>
              )}
              <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 8px ${T.shadow}`}}>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>Broadcast Message</div>
                <textarea value={announcement} onChange={e=>setAnnouncement(e.target.value)} placeholder="Send a message to all users..." style={{width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:12,padding:"11px 14px",fontSize:14,color:T.ink,resize:"none",outline:"none",fontFamily:"'Nunito',sans-serif",minHeight:80,marginBottom:10}}/>
                <button style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:11,padding:"10px 20px",color:"white",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",opacity:announcement.trim()?1:0.5}}>Send to All Users</button>
              </div>
            </div>
          )}

          {/* USERS */}
          {tab==="users"&&(
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
                <div>
                  <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,color:T.ink}}>User Management</h2>
                  <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>{users.length} users · {users.filter(u=>u.plan==="premium").length} premium</p>
                </div>
                <button style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"9px 16px",color:"white",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>+ Invite</button>
              </div>
              {users.map(u=>(
                <div key={u.id} style={{background:T.card,border:`1px solid ${u.crisis?T.accent+"44":T.border}`,borderRadius:16,padding:16,marginBottom:10,boxShadow:`0 1px 6px ${T.shadow}`}}>
                  <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:12}}>
                    <div style={{width:40,height:40,borderRadius:"50%",background:u.crisis?`${T.accent}18`:`${T.primary}15`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:800,color:u.crisis?T.accent:T.primary}}>{u.name[0]}</div>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",gap:8,alignItems:"center"}}>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:800,color:T.ink}}>{u.name}</div>
                        {u.crisis&&<span style={{background:T.accentL,border:`1px solid ${T.accent}44`,borderRadius:20,padding:"1px 8px",fontSize:10,color:T.accent,fontWeight:800}}>CRISIS</span>}
                        {u.status==="inactive"&&<span style={{background:T.bg3,border:`1px solid ${T.border}`,borderRadius:20,padding:"1px 8px",fontSize:10,color:T.inkLight,fontWeight:700}}>INACTIVE</span>}
                      </div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:1}}>{u.email} · {u.lastSeen}</div>
                    </div>
                    <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
                      <span style={{background:u.plan==="premium"?T.goldL:T.bg2,border:`1px solid ${u.plan==="premium"?T.gold+"33":T.border}`,borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:800,color:u.plan==="premium"?T.gold:T.inkLight,fontFamily:"'Nunito',sans-serif",textTransform:"uppercase"}}>{u.plan}</span>
                      <span style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:u.moodAvg>=7?T.primary:u.moodAvg>=5?T.gold:T.accent}}>😊{u.moodAvg}</span>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:7}}>
                    {["View","Message","Edit Plan",u.crisis?"Escalate 🚨":"Suspend"].map((action,i)=>(
                      <button key={action} style={{flex:1,background:i===3?T.accentL:T.bg2,border:`1px solid ${i===3?T.accent+"33":T.border}`,borderRadius:9,padding:"7px",fontSize:11,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif",color:i===3?T.accent:T.inkMid,textAlign:"center"}}>{action}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ANALYTICS */}
          {tab==="analytics"&&(
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,color:T.ink}}>Platform Analytics</h2>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
                {[["DAU","4","Daily active"],["Retention","83%","30-day"],["Avg Session","8.3m","Per user"],["Premium CVR","75%","Free → Paid"],["NPS","74","Score"],["Churn","0%","This month"]].map(([l,v,sub])=>(
                  <div key={l} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:14,padding:14,textAlign:"center",boxShadow:`0 1px 5px ${T.shadow}`}}>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:22,fontWeight:900,color:T.primary}}>{v}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:2}}>{l}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkFaint,fontStyle:"italic",marginTop:1}}>{sub}</div>
                  </div>
                ))}
              </div>
              <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:20,boxShadow:`0 2px 8px ${T.shadow}`}}>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>Mood Distribution (All Users)</div>
                {[["Very low 1-3","8%",T.accent],["Low 4-5","22%",T.gold],["Neutral 6","25%","#aaa"],["Good 7-8","32%",T.primary],["Excellent 9-10","13%",T.sage]].map(([l,v,c])=>(
                  <div key={l} style={{marginBottom:10}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkMid}}>{l}</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:c}}>{v}</div>
                    </div>
                    <div style={{height:6,background:T.bg3,borderRadius:3}}><div style={{height:"100%",width:v,background:c,borderRadius:3}}/></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOG ADMIN */}
          {tab==="blog"&&(
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
                <div>
                  <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,color:T.ink}}>Blog Management</h2>
                  <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginTop:2}}>{BLOG_POSTS.length} articles published</p>
                </div>
                <button style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:12,padding:"9px 16px",color:"white",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>+ New Article</button>
              </div>
              {BLOG_POSTS.map(post=>(
                <div key={post.id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:16,marginBottom:10,boxShadow:`0 1px 5px ${T.shadow}`,display:"flex",gap:14,alignItems:"center"}}>
                  <span style={{fontSize:28,flexShrink:0}}>{post.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:800,color:T.ink}}>{post.title}</div>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,marginTop:2}}>{post.author} · {post.date} · {post.read} read · {post.cat}</div>
                  </div>
                  <div style={{display:"flex",gap:8,flexShrink:0}}>
                    <button style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:9,padding:"6px 12px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",color:T.inkMid}}>✏️ Edit</button>
                    <button style={{background:T.accentL,border:`1px solid ${T.accent}33`,borderRadius:9,padding:"6px 12px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",color:T.accent}}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* AI PERSONAS */}
          {tab==="ai"&&(
            <div>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,color:T.ink,marginBottom:6}}>AI Persona Management</h2>
              <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginBottom:16}}>Edit personality and system prompts. Changes apply immediately.</p>
              {personas.map(p=>(
                <div key={p.id} style={{background:T.card,border:`1px solid ${editPersona===p.id?p.color+"44":T.border}`,borderRadius:16,padding:18,marginBottom:10,boxShadow:`0 1px 5px ${T.shadow}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:editPersona===p.id?12:0}}>
                    <div style={{width:42,height:42,borderRadius:13,background:`${p.color}12`,border:`1.5px solid ${p.color}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{p.avatar}</div>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:800,color:T.ink}}>{p.name}</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight}}>{p.role}</div>
                    </div>
                    <button onClick={()=>{if(editPersona===p.id)setEditPersona(null);else{setEditPersona(p.id);setEditPrompt(p.voice||"");}}} style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:10,padding:"6px 14px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",color:T.inkMid}}>{editPersona===p.id?"Done":"✏️ Edit"}</button>
                  </div>
                  {editPersona===p.id&&(
                    <div style={{animation:"fadeUp 0.3s ease"}}>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:6}}>System Prompt / Personality</div>
                      <textarea value={editPrompt} onChange={e=>setEditPrompt(e.target.value)} style={{width:"100%",background:T.bg2,border:`1.5px solid ${T.border}`,borderRadius:10,padding:"11px 13px",fontSize:12,color:T.ink,resize:"none",outline:"none",fontFamily:"'Nunito',sans-serif",minHeight:90,marginBottom:10}}/>
                      <button onClick={()=>{setPersonas(pp=>pp.map(x=>x.id===p.id?{...x,voice:editPrompt}:x));setEditPersona(null);}} style={{background:`linear-gradient(135deg,${T.primary},${T.primaryL})`,border:"none",borderRadius:10,padding:"9px 18px",color:"white",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Save Changes</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* FEATURES */}
          {tab==="features"&&(
            <div>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,color:T.ink,marginBottom:6}}>Feature Toggles</h2>
              <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginBottom:16}}>Enable or disable platform features in real-time for all users.</p>
              <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,overflow:"hidden",boxShadow:`0 2px 8px ${T.shadow}`}}>
                {Object.entries(features).map(([key,val],i)=>{
                  const labels={breathing:"🌬️ Box Breathing",grounding:"🌍 5-4-3-2-1 Grounding",gratitude:"🙏 Gratitude Practice",cbt:"💭 CBT Thought Record",voice:"🎙️ Voice Therapy",wearables:"⌚ Wearable Integration",therapist:"👨‍⚕️ Therapist Portal",couples:"💑 Couples Mode",family:"👨‍👩‍👧 Family Dashboard",community:"🤝 Community Feed",blog:"📰 Blog & Articles",calculators:"🧮 Wellness Calculators",wellnessSpace:"🌸 Wellness Space"};
                  return(
                    <div key={key} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 18px",borderBottom:i<Object.keys(features).length-1?`1px solid ${T.bg3}`:"none"}}>
                      <div>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,color:val?T.ink:T.inkLight}}>{labels[key]}</div>
                        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkFaint,fontStyle:"italic",marginTop:1}}>{"voice wearables therapist couples family".includes(key)?"Premium only":"All plans"}</div>
                      </div>
                      {tog(key)}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PLANS */}
          {tab==="plans"&&(
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,color:T.ink}}>Plans & Pricing</h2>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[["free","Free",["10 AI msgs/day","5 assessments","3 tools","7-day stats","Basic journal"]],["plus","Plus",["Unlimited AI","8 personas","All tools","Full assessments","Weekly reports"]],["premium","Premium",["Everything in Plus","Voice therapy","Wearables","Emotional Twin","PDF exports"]],["corporate","Corporate",["Everything in Premium","Admin dashboard","Team analytics","HR integration","Custom branding"]]].map(([id,label,features2])=>(
                  <div key={id} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,padding:18,boxShadow:`0 2px 8px ${T.shadow}`}}>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:10,fontWeight:800,color:T.primary,textTransform:"uppercase",letterSpacing:"1px",marginBottom:8}}>{label}</div>
                    <div style={{display:"flex",alignItems:"baseline",gap:4,marginBottom:12}}>
                      <span style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkLight}}>£</span>
                      <input value={prices[id]} onChange={e=>setPrices(p=>({...p,[id]:e.target.value}))} style={{width:70,background:"transparent",border:"none",borderBottom:`2px solid ${T.border}`,fontSize:28,fontWeight:800,color:T.ink,outline:"none",fontFamily:"'Nunito',sans-serif",padding:"2px 0"}}/>
                      <span style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight}}>/{id==="corporate"?"user/mo":"mo"}</span>
                    </div>
                    <div style={{display:"flex",flexDirection:"column",gap:4,marginBottom:12}}>
                      {features2.map(f=><div key={f} style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkMid,display:"flex",gap:6}}><span style={{color:T.primary,fontWeight:800}}>✓</span>{f}</div>)}
                    </div>
                    <button style={{width:"100%",background:T.bg2,border:`1px solid ${T.border}`,borderRadius:9,padding:"8px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",color:T.inkMid}}>Edit Features</button>
                  </div>
                ))}
              </div>
              <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:16,padding:18,boxShadow:`0 2px 8px ${T.shadow}`}}>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,fontWeight:800,color:T.inkLight,textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>Revenue</div>
                {[["MRR","£47.93","↑ 12%"],["Active Subs","3","Premium"],["Churn","0%","This month"]].map(([l,v,sub])=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:`1px solid ${T.bg3}`}}>
                    <div style={{fontFamily:"'Nunito',sans-serif",fontSize:13,color:T.inkMid}}>{l}</div>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}><span style={{fontFamily:"'Nunito',sans-serif",fontSize:16,fontWeight:800,color:T.primary}}>{v}</span><span style={{fontFamily:"'Nunito',sans-serif",fontSize:10,color:T.inkFaint,fontStyle:"italic"}}>{sub}</span></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LEGAL */}
          {tab==="legal"&&(
            <div>
              <h2 style={{fontFamily:"'Fraunces',serif",fontSize:24,color:T.ink,marginBottom:6}}>Legal & Compliance</h2>
              <p style={{fontFamily:"'Nunito',sans-serif",fontSize:12,color:T.inkLight,marginBottom:16}}>GDPR compliant · info@gphcommunity.com</p>
              <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:18,overflow:"hidden",boxShadow:`0 2px 8px ${T.shadow}`,marginBottom:14}}>
                {[["📄","Privacy Policy (GDPR)","GDPR Article 9","22 May 2025"],["📋","Terms & Conditions","UK Consumer Rights Act","22 May 2025"],["🍪","Cookie Policy","Cookie consent management","22 May 2025"],["⚕️","Medical Disclaimer","Wellness tool — not medical","22 May 2025"],["🔒","Data Consent Policy","Right to erasure & export","22 May 2025"]].map(([icon,title,sub,date],i)=>(
                  <div key={title} style={{display:"flex",gap:12,alignItems:"center",padding:"15px 18px",borderBottom:`1px solid ${T.bg3}`,cursor:"pointer"}}>
                    <div style={{width:40,height:40,borderRadius:12,background:T.bg2,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{icon}</div>
                    <div style={{flex:1}}>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:14,fontWeight:700,color:T.ink}}>{title}</div>
                      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:11,color:T.inkLight,fontStyle:"italic",marginTop:1}}>{sub} · Updated {date}</div>
                    </div>
                    <button style={{background:T.bg2,border:`1px solid ${T.border}`,borderRadius:9,padding:"5px 12px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",color:T.inkMid}}>Edit</button>
                  </div>
                ))}
              </div>
              <div style={{background:T.goldL,border:`1px solid ${T.gold}33`,borderRadius:16,padding:18}}>
                <div style={{fontFamily:"'Nunito',sans-serif",fontSize:12,fontWeight:800,color:T.gold,marginBottom:10}}>GDPR Checklist</div>
                {[["Encryption at rest + in transit","✓"],["Consent-based collection","✓"],["Right to delete + export","✓"],["ICO registration","✓"],["DPIA completed","✓"],["BAA with vendors","⏳"]].map(([item,status])=>(
                  <div key={item} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${T.gold}22`,fontFamily:"'Nunito',sans-serif",fontSize:12}}>
                    <span style={{color:T.inkMid}}>{item}</span>
                    <span style={{color:status==="✓"?T.primary:T.gold,fontWeight:800}}>{status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
