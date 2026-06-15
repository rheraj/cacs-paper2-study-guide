/* ============================================================
 * CACS Paper 2 – Interactive Study Guide
 * 
 *
 * Filename:
 *   cacs-guide.js
 *
 * Usage:
 *   <!DOCTYPE html>
 *   <html lang="en">
 *   <head><meta charset="UTF-8"></head>
 *   <body><script src="cacs-guide.js"></script></body>
 *   </html>
 *
 * Required optional music file:
 *   focus-piano.mp3
 * ============================================================ */

(function () {
  "use strict";

  function setMeta() {
    document.documentElement.setAttribute("lang", "en");
    document.title = "CACS Paper 2 – Interactive Study Guide";

    if (!document.querySelector("meta[charset]")) {
      var mc = document.createElement("meta");
      mc.setAttribute("charset", "UTF-8");
      document.head.appendChild(mc);
    }

    if (!document.querySelector('meta[name="viewport"]')) {
      var mv = document.createElement("meta");
      mv.setAttribute("name", "viewport");
      mv.setAttribute("content", "width=device-width, initial-scale=1.0");
      document.head.appendChild(mv);
    }
  }

  var CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{
  font-family:'Inter','Segoe UI',Arial,sans-serif;
  background:
    radial-gradient(circle at 10% 12%, rgba(221,214,255,0.42), transparent 20%),
    radial-gradient(circle at 88% 12%, rgba(205,238,255,0.38), transparent 22%),
    radial-gradient(circle at 18% 82%, rgba(216,245,223,0.30), transparent 20%),
    radial-gradient(circle at 92% 86%, rgba(255,240,184,0.26), transparent 22%),
    linear-gradient(135deg,#fbf6ef 0%,#f4efe8 46%,#eef4f8 100%);
  color:#3f342e;
  font-size:18px;
  line-height:1.72;
}
nav{
  background:rgba(74,61,54,0.88);
  position:sticky;
  top:0;
  z-index:1000;
  box-shadow:0 14px 32px rgba(71,48,37,0.17);
  backdrop-filter:blur(18px);
  -webkit-backdrop-filter:blur(18px);
  border-bottom:1px solid rgba(255,255,255,0.18);
}
.nav-top{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:12px;
  padding:10px 14px 4px;
  position:relative;
}
nav .brand{
  color:#fff8ed;
  text-align:center;
  font-size:1.13em;
  font-weight:900;
  letter-spacing:.025em;
}
.nav-music-btn{
  position:absolute;
  right:16px;
  top:50%;
  transform:translateY(-50%);
  border:none;
  border-radius:999px;
  padding:7px 12px;
  font-size:.78em;
  font-weight:850;
  cursor:pointer;
  background:rgba(255,253,247,0.18);
  color:#fffdf7;
  border:1px solid rgba(255,255,255,0.24);
  box-shadow:0 8px 18px rgba(71,48,37,0.12);
  white-space:nowrap;
}
.nav-music-btn:hover{
  filter:brightness(1.08);
  transform:translateY(calc(-50% - 1px));
}
.tab-bar{
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:9px;
  padding:9px 12px 13px;
}
.tab-btn{
  border:none;
  padding:10px 16px;
  border-radius:999px;
  cursor:pointer;
  font-size:.84em;
  font-weight:850;
  transition:all .2s;
  color:#fffdf7;
  white-space:nowrap;
  box-shadow:0 8px 18px rgba(71,48,37,0.14);
}
.tab-btn:hover{
  filter:brightness(1.08);
  transform:translateY(-2px);
}
.tab-btn.active{
  box-shadow:0 0 0 3px rgba(255,255,255,0.42),0 12px 24px rgba(0,0,0,0.15);
  transform:translateY(-2px);
}
.t-home{background:#8d7cb8}
.t-ch1{background:#7f9fc4}
.t-ch2{background:#8aa6c2}
.t-ch3{background:#88a89a}
.t-ch4{background:#d0a07a}
.t-ch5{background:#9ea986}
.t-ch6{background:#b8948d}
.t-ch7{background:#a093cb}
.t-ch8{background:#7d9ab8}
.t-ch9{background:#c58f77}
.t-ch10{background:#8d7f9f}
.t-formulas{background:#88a89a}
.t-flash{background:#a093cb}
.t-quiz{background:#c58f77}

.tab-content{
  display:none;
  padding:26px 22px 38px;
  max-width:1800px;
  margin:0 auto;
}
.tab-content.active{display:block}

.card{
  background:rgba(255,253,247,0.90);
  border:1px solid rgba(155,106,74,0.16);
  border-radius:24px;
  padding:26px;
  margin:18px 0;
  box-shadow:0 16px 36px rgba(94,64,44,0.10);
  backdrop-filter:blur(12px);
  -webkit-backdrop-filter:blur(12px);
}
.card h2{
  font-size:2.1em;
  font-weight:900;
  color:#3f342e;
  margin-bottom:14px;
}
.home-hero{
  padding:24px;
  text-align:left;
  background:
    linear-gradient(135deg, rgba(234,227,245,0.92) 0%, rgba(228,237,246,0.92) 55%, rgba(239,244,238,0.92) 100%);
  color:#3f342e;
  border-radius:34px;
  box-shadow:0 22px 48px rgba(82,66,52,0.10);
  margin-bottom:18px;
}
.top-strip-card,
.hero-intro-card,
.hero-tools-card{
  background:rgba(255,252,247,0.82);
  border:1px solid rgba(181,158,140,0.18);
  box-shadow:0 16px 34px rgba(82,66,52,0.08);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
}
.top-strip-card{
  border-radius:28px;
  padding:18px 24px;
  margin-bottom:18px;
  text-align:center;
}
.strip-label{
  text-transform:uppercase;
  letter-spacing:.16em;
  font-size:.86em;
  color:#8a7569;
  font-weight:900;
  margin-bottom:6px;
}
.strip-title{
  color:#3f342e;
  font-size:1.22em;
  font-weight:950;
  letter-spacing:.04em;
  margin-bottom:14px;
}
.team-members{
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:10px;
}
.team-members span{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  padding:9px 16px;
  border-radius:999px;
  background:#fffdf8;
  border:1px solid rgba(181,158,140,0.18);
  color:#5f5149;
  font-size:.92em;
  font-weight:850;
}
.music-strip-card{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:18px;
}
.music-strip-left{flex:1 1 auto}
.music-strip-right{flex:0 0 auto}
.music-btn{
  min-width:160px;
  padding:12px 18px;
  border-radius:999px;
  border:1px solid rgba(181,158,140,0.18);
  background:linear-gradient(135deg,#efe0b1,#f2ceb0);
  color:#5a4032;
  font-size:.96em;
  font-weight:900;
  box-shadow:0 8px 20px rgba(82,66,52,0.08);
  cursor:pointer;
}
.music-btn:hover{transform:translateY(-2px)}
.neutral-main-grid{
  display:grid;
  grid-template-columns:minmax(0,1.25fr) minmax(320px,.75fr);
  gap:22px;
  align-items:stretch;
}
.hero-intro-card{
  border-radius:30px;
  padding:30px 30px 28px;
}
.hero-tools-card{
  border-radius:30px;
  padding:28px;
}
.hero-chip{
  display:inline-block;
  margin-bottom:18px;
  padding:8px 16px;
  border-radius:999px;
  background:#fffdf8;
  border:1px solid rgba(181,158,140,0.18);
  color:#6f5b47;
  box-shadow:0 8px 18px rgba(82,66,52,0.05);
  font-size:.9em;
  font-weight:850;
}
.home-hero h1{
  color:#3f342e;
  font-size:2.28em;
  line-height:1.12;
  margin:0 0 18px;
  letter-spacing:-.02em;
}
.hero-sub{
  color:#5f5149;
  font-size:1.08em;
  line-height:1.68;
  font-weight:650;
  max-width:820px;
  margin:0 0 22px;
}
.hero-actions{
  display:flex;
  flex-wrap:wrap;
  justify-content:flex-start;
  gap:12px;
  margin-top:20px;
}
.hero-btn{
  border:none;
  border-radius:999px;
  padding:13px 20px;
  font-weight:850;
  cursor:pointer;
  transition:all .2s ease;
  font-size:1em;
}
.hero-btn:hover{transform:translateY(-2px)}
.hero-btn.primary{
  background:linear-gradient(135deg,#8d7cb8,#7f9fc4);
  color:#fffdf8;
  box-shadow:0 10px 22px rgba(88,83,132,0.18);
}
.hero-btn.secondary{
  background:#fffdf8;
  color:#66574c;
  border:1px solid rgba(181,158,140,0.18);
  box-shadow:0 8px 18px rgba(82,66,52,0.05);
}
.clean-stats{
  display:grid;
  grid-template-columns:1fr;
  gap:12px;
}
.hero-stat{
  width:100%;
  display:flex;
  align-items:center;
  gap:12px;
  text-align:left;
  padding:14px 15px;
  border-radius:18px;
  background:#fffdf8;
  border:1px solid rgba(181,158,140,0.18);
  color:#3f342e;
  cursor:pointer;
  box-shadow:0 8px 18px rgba(82,66,52,0.05);
}
.hero-stat:hover{
  transform:translateY(-2px);
  background:#f8f5ef;
}
.stat-icon{
  width:40px;
  height:40px;
  border-radius:14px;
  display:flex;
  align-items:center;
  justify-content:center;
  background:linear-gradient(135deg,#ece3d3,#dbe7ef);
  font-size:1.18em;
  flex-shrink:0;
}
.hero-stat strong{
  display:block;
  color:#3f342e;
  font-size:1.02em;
  line-height:1.2;
}
.hero-stat small{
  display:block;
  color:#7f6c61;
  font-size:.86em;
  margin-top:3px;
}

.ch-grid{
  display:grid;
  grid-template-columns:repeat(4, minmax(0, 1fr));
  gap:20px;
  margin-top:20px;
}
.ch-card{
  border:none;
  border-radius:30px;
  padding:26px 26px;
  min-height:235px;
  text-align:left;
  cursor:pointer;
  transition:transform .2s;
  box-shadow:0 16px 36px rgba(94,64,44,0.10);
  position:relative;
  overflow:hidden;
  display:flex;
  flex-direction:column;
  justify-content:flex-start;
}
.ch-card:hover{transform:translateY(-4px)}
.ch-card::before{
  content:"";
  position:absolute;
  inset:0;
  background:rgba(255,255,255,0.30);
  pointer-events:none;
}
.ch-card::after{
  content:"→";
  position:absolute;
  right:24px;
  bottom:20px;
  color:#4b4038;
  font-size:1.9em;
  font-weight:900;
  opacity:.85;
}
.ch-card h3{
  display:flex;
  align-items:flex-start;
  gap:12px;
  font-size:1.55em;
  font-weight:900;
  line-height:1.2;
  margin-bottom:16px;
  color:#3f342e;
  position:relative;
  z-index:2;
}
.ch-card p{
  font-size:1.18em;
  font-weight:800;
  line-height:1.55;
  color:#4d4038;
  opacity:1;
  position:relative;
  z-index:2;
  max-width:94%;
}
.ch-emoji{
  font-size:1.05em;
  line-height:1.1;
  flex-shrink:0;
  margin-top:2px;
}
.ch-grid .ch-card:nth-child(1){background:linear-gradient(135deg,#b9c9dd,#89a6c1)}
.ch-grid .ch-card:nth-child(2){background:linear-gradient(135deg,#c7d3df,#9eb1c5)}
.ch-grid .ch-card:nth-child(3){background:linear-gradient(135deg,#b8d0c5,#8ea89e)}
.ch-grid .ch-card:nth-child(4){background:linear-gradient(135deg,#efd2b9,#d7a47d)}
.ch-grid .ch-card:nth-child(5){background:linear-gradient(135deg,#d6dfc8,#a5b08f)}
.ch-grid .ch-card:nth-child(6){background:linear-gradient(135deg,#d9c6c0,#b6948d)}
.ch-grid .ch-card:nth-child(7){background:linear-gradient(135deg,#d4ccdf,#a093cb)}
.ch-grid .ch-card:nth-child(8){background:linear-gradient(135deg,#c7d8df,#8caabc)}
.ch-grid .ch-card:nth-child(9){background:linear-gradient(135deg,#e6d2c2,#c58f77)}
.ch-grid .ch-card:nth-child(10){background:linear-gradient(135deg,#d9d2c7,#aaa092)}
.ch-grid .ch-card:nth-child(11){background:linear-gradient(135deg,#d4ccdf,#a093cb)}
.ch-grid .ch-card:nth-child(12){background:linear-gradient(135deg,#e6d2c2,#c58f77)}

.ch-header{
  border-radius:28px;
  padding:32px 24px;
  margin-bottom:18px;
  color:#fffaf2;
  text-align:center;
  box-shadow:0 26px 60px rgba(94,64,44,0.14);
}
.ch-header h2{
  font-size:1.85em;
  margin-bottom:8px;
  color:#fffaf2;
  text-shadow:0 2px 12px rgba(40,30,24,0.18);
}
.ch-header p{
  font-size:1.02em;
  color:rgba(255,250,242,.96);
  text-shadow:0 2px 12px rgba(40,30,24,0.18);
}
#ch1 .ch-header{background:linear-gradient(135deg,#4f647a,#7d9ab8)}
#ch2 .ch-header{background:linear-gradient(135deg,#365b78,#6f8fac)}
#ch3 .ch-header{background:linear-gradient(135deg,#55786c,#85a398)}
#ch4 .ch-header{background:linear-gradient(135deg,#8f6b4f,#c49a76)}
#ch5 .ch-header{background:linear-gradient(135deg,#69765c,#98a486)}
#ch6 .ch-header{background:linear-gradient(135deg,#785f5a,#ad8d86)}
#ch7 .ch-header{background:linear-gradient(135deg,#5f5574,#8d7f9f)}
#ch8 .ch-header{background:linear-gradient(135deg,#536879,#7f98aa)}
#ch9 .ch-header{background:linear-gradient(135deg,#8b715d,#b39478)}
#ch10 .ch-header{background:linear-gradient(135deg,#6b625a,#9c9187)}

.acc{
  border:1px solid rgba(155,106,74,0.16);
  border-radius:16px;
  margin:10px 0;
  overflow:hidden;
  background:#fffdf7;
  box-shadow:0 8px 20px rgba(94,64,44,0.05);
}
.acc-head{
  background:linear-gradient(180deg,#fffdf7 0%,#fff1f6 100%);
  color:#4a3a35;
  padding:17px 20px;
  cursor:pointer;
  font-weight:850;
  display:flex;
  justify-content:space-between;
  align-items:center;
  transition:background .2s;
  font-size:1.03em;
}
.acc-head:hover{background:linear-gradient(180deg,#fff7fb 0%,#f3efff 100%)}
.acc-body{
  display:none;
  padding:20px;
  border-top:1px solid rgba(155,106,74,0.16);
  background:#fffdf7;
  color:#3f342e;
}
.acc-body.open{
  display:block;
  animation:fadeIn .25s ease;
}
.arr{transition:transform .3s;font-size:.8em}
.acc-head.open .arr{transform:rotate(180deg)}
@keyframes fadeIn{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}

.concept-box,
.analogy-box,
.tip-box,
.warning-box,
.case-box,
.ex-box{
  border-radius:0 18px 18px 0;
  padding:16px 18px;
  margin:12px 0;
}
.concept-box{border-left:6px solid #8aa6c2;background:#eef5fb}
.analogy-box{border-left:6px solid #d0a07a;background:#fff3e9}
.tip-box{border-left:6px solid #88a89a;background:#eff7f2}
.warning-box{border-left:6px solid #b8948d;background:#fff1ef}
.case-box{
  background:#edf8ff;
  border:2px solid #8ed8f8;
  border-radius:18px;
}
.ex-box{
  background:#fff8df;
  border:2px dashed #f0c96d;
  border-radius:18px;
}
.icon-lbl{
  font-size:1em;
  font-weight:850;
  margin-bottom:6px;
}
h2{font-size:1.7em;margin-bottom:10px}
h3{font-size:1.28em;margin:14px 0 8px;color:#1a1a2e}
h4{font-size:1.12em;margin:8px 0 5px}
p{margin-bottom:10px}
ul,ol{padding-left:22px;margin-bottom:9px}
li{margin-bottom:4px}
.tbl{
  width:100%;
  border-collapse:separate;
  border-spacing:0;
  margin:10px 0;
  font-size:.92em;
  overflow:hidden;
  border-radius:18px;
  border:1px solid rgba(155,106,74,0.16);
}
.tbl th{
  background:#7c6bcf;
  color:#fffdf7;
  padding:10px 12px;
  text-align:left;
  font-weight:850;
}
.tbl td{
  padding:9px 12px;
  border-bottom:1px solid rgba(155,106,74,0.13);
  background:#fffdf7;
  color:#3f342e;
}
.tbl tr:nth-child(even) td{background:#fff6ed}
.tbl tr:hover td{background:#f3efff}

.fc-grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(265px,1fr));
  gap:14px;
  margin:12px 0;
}
.fc{
  perspective:1000px;
  height:205px;
  cursor:pointer;
}
.fc-inner{
  position:relative;
  width:100%;
  height:100%;
  transition:transform .55s;
  transform-style:preserve-3d;
}
.fc.flipped .fc-inner{transform:rotateY(180deg)}
.fc-front,.fc-back{
  position:absolute;
  width:100%;
  height:100%;
  backface-visibility:hidden;
  border-radius:24px;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:16px;
  text-align:center;
  box-shadow:0 16px 36px rgba(94,64,44,0.10);
}
.fc-front{
  background:linear-gradient(135deg,#536879,#7f98aa);
  color:#fffaf2;
  font-weight:800;
  font-size:1.02em;
  text-shadow:0 2px 10px rgba(30,24,20,0.18);
}
.fc-back{
  background:linear-gradient(135deg,#4c635a,#788f84);
  color:#fffaf2;
  transform:rotateY(180deg);
  font-size:.92em;
  line-height:1.5;
  text-shadow:0 2px 10px rgba(30,24,20,0.18);
}
.fc-num{
  position:absolute;
  top:9px;
  right:11px;
  font-size:.72em;
  opacity:.65;
}
.fc-controls{
  display:flex;
  flex-wrap:wrap;
  gap:8px;
  margin:12px 0;
  align-items:center;
}
.fc-btn{
  background:#8d7f9f;
  color:#fffaf2;
  border:none;
  padding:9px 18px;
  border-radius:999px;
  cursor:pointer;
  font-size:.95em;
  font-weight:850;
  transition:all .2s;
  box-shadow:0 8px 18px rgba(82,66,52,0.10);
}
.fc-btn:hover{background:#746985;transform:translateY(-2px)}

.quiz-hero{
  background:
    radial-gradient(circle at top right, rgba(255,255,255,0.14), transparent 28%),
    linear-gradient(135deg,#5f6374,#7f8fa3,#b2947a);
  color:#fffaf2;
  border-radius:28px;
  padding:28px;
  text-align:center;
  margin-bottom:14px;
  box-shadow:0 20px 45px rgba(82,66,52,0.12);
  text-shadow:0 2px 12px rgba(40,30,24,0.18);
}
.quiz-hero h2{font-size:1.6em;margin-bottom:8px}
.q-card{
  background:rgba(255,253,247,0.90);
  border:1px solid rgba(155,106,74,0.16);
  border-radius:24px;
  padding:24px;
  margin:12px 0;
  box-shadow:0 16px 36px rgba(94,64,44,0.10);
  display:none;
}
.q-card.active{display:block;animation:fadeIn .3s ease}
.q-num{
  font-size:.76em;
  color:#6b7280;
  font-weight:700;
  text-transform:uppercase;
  margin-bottom:7px;
}
.q-text{
  font-weight:800;
  font-size:1.08em;
  margin-bottom:12px;
  line-height:1.5;
}
.opts{
  display:flex;
  flex-direction:column;
  gap:8px;
}
.opt{
  display:flex;
  align-items:flex-start;
  gap:12px;
  padding:15px 18px;
  border:1.5px solid rgba(155,106,74,0.15);
  border-radius:18px;
  cursor:pointer;
  transition:border-color .2s,background .2s;
  background:#fffdf7;
  color:#3f342e;
  text-align:left;
  font-size:1em;
  font-weight:400;
  width:100%;
  box-shadow:0 6px 16px rgba(94,64,44,0.04);
}
.opt-letter{
  display:flex;
  align-items:center;
  justify-content:center;
  min-width:32px;
  height:32px;
  border-radius:50%;
  border:1.5px solid #8d7cb8;
  font-weight:800;
  font-size:.85em;
  flex-shrink:0;
  color:#6b59ad;
  transition:all .2s;
}
.opt-text{
  line-height:1.5;
  padding-top:2px;
  flex:1;
}
.opt:hover:not(.locked){
  border-color:#8d7cb8;
  background:#f4f0ff;
}
.opt.correct{background:#effbf2!important;border-color:#8fd9a8!important}
.opt.correct .opt-letter{background:#8fd9a8!important;border-color:#8fd9a8!important;color:#fff!important}
.opt.wrong{background:#fff1e8!important;border-color:#ff9fbd!important}
.opt.wrong .opt-letter{background:#ff9fbd!important;border-color:#ff9fbd!important;color:#fff!important}
.opt.show-correct{background:#effbf2!important;border-color:#8fd9a8!important}
.opt.show-correct .opt-letter{background:#8fd9a8!important;border-color:#8fd9a8!important;color:#fff!important}
.opt.locked{cursor:default}
.expl{
  display:none;
  background:#effbf2;
  border-left:5px solid #8fd9a8;
  border-radius:0 14px 14px 0;
  padding:11px;
  margin-top:9px;
  font-size:.9em;
  line-height:1.55;
}
.expl.show{display:block;animation:fadeIn .3s ease}
.q-progress{
  background:#e5e7eb;
  border-radius:10px;
  height:7px;
  margin:8px 0;
}
.q-fill{
  background:linear-gradient(90deg,#8d7cb8,#7f9fc4,#88a89a,#d0a07a);
  border-radius:10px;
  height:100%;
  transition:width .4s;
}
.quiz-score{
  background:linear-gradient(135deg,#8d7cb8,#7f9fc4,#88a89a);
  color:#fffaf2;
  border-radius:28px;
  padding:30px;
  text-align:center;
  display:none;
  box-shadow:0 20px 45px rgba(82,66,52,0.12);
}
.quiz-score h2{font-size:2.6em;margin-bottom:8px}
.qbtn{
  border:none;
  padding:10px 24px;
  border-radius:999px;
  cursor:pointer;
  font-size:.95em;
  font-weight:850;
  transition:all .2s;
  margin:5px;
  box-shadow:0 9px 20px rgba(126,88,120,0.16);
}
.qbtn:hover{transform:translateY(-2px);filter:brightness(1.1)}

.badge{
  display:inline-block;
  padding:3px 10px;
  border-radius:12px;
  font-size:.77em;
  font-weight:800;
  margin:2px;
}
.b-blue{background:#dbeafe;color:#1e40af}
.b-green{background:#dcfce7;color:#166534}
.b-red{background:#fee2e2;color:#991b1b}
.b-yellow{background:#fef9c3;color:#854d0e}
.b-purple{background:#ede9fe;color:#4c1d95}
.b-orange{background:#ffedd5;color:#9a3412}

@media(max-width:1100px){
  .neutral-main-grid{
    grid-template-columns:1fr;
  }

  .ch-grid{
    grid-template-columns:repeat(2, minmax(0, 1fr));
  }

  .music-strip-card{
    flex-direction:column;
    align-items:flex-start;
  }

  .music-strip-right{
    width:100%;
  }

  .music-btn{
    width:100%;
  }
}

@media(max-width:600px){
  body{font-size:16px}

  .tab-btn{
    font-size:.72em;
    padding:7px 10px;
  }

  .nav-top{
    padding:10px 12px 4px;
    justify-content:space-between;
  }

  nav .brand{
    text-align:left;
    font-size:1em;
    padding-right:8px;
  }

  .nav-music-btn{
    position:static;
    transform:none;
    font-size:.72em;
    padding:7px 10px;
    flex-shrink:0;
  }

  .tab-content{
    padding:24px 16px 34px;
  }

  .home-hero{
    padding:18px;
  }

  .top-strip-card,
  .hero-intro-card,
  .hero-tools-card{
    padding:20px;
    border-radius:24px;
  }

  .home-hero h1{
    font-size:1.68em;
  }

  .hero-sub{
    font-size:1em;
  }

  .hero-actions{
    justify-content:center;
  }

  .hero-btn{
    width:100%;
  }

  .team-members{
    flex-direction:column;
    align-items:stretch;
  }

  .team-members span{
    width:100%;
  }

  .fc-grid,
  .ch-grid{
    grid-template-columns:1fr;
  }

  .ch-card{
    min-height:200px;
    padding:22px 20px;
  }

  .ch-card h3{
    font-size:1.35em;
  }

  .ch-card p{
    font-size:1.05em;
    max-width:94%;
  }
}

/* ===== END-OF-CHAPTER QUIZZES ===== */
.chapter-end-quiz{
  margin-top:22px;
}
.chapter-end-quiz .quiz-hero{
  padding:24px;
  margin-bottom:16px;
}
.chapter-end-quiz .q-card{
  display:none;
}
.chapter-end-quiz .q-card.active{
  display:block;
}
.q-scenario{
  background:#fff8df;
  border-left:5px solid #d0a07a;
  border-radius:0 14px 14px 0;
  padding:13px 15px;
  margin:10px 0 14px;
  font-size:.92em;
  line-height:1.58;
  color:#4a3a35;
}
.q-scenario-title{
  font-weight:900;
  margin-bottom:5px;
  color:#5a4032;
}


/* ===== END-OF-CHAPTER QUIZ START SCREEN ===== */
.chapter-end-quiz .chapter-quiz-intro{
  text-align:center;
  padding:10px 18px 4px;
}

.chapter-end-quiz .chapter-quiz-intro p{
  max-width:1500px;
  margin:10px auto 18px;
  color:#4a3a35;
  font-size:1.18em;
  line-height:1.62;
  font-weight:700;
}

.chapter-end-quiz .chapter-quiz-start{
  display:flex;
  justify-content:center;
  align-items:center;
  margin:18px 0 8px;
}

.chapter-end-quiz .chapter-quiz-start .qbtn{
  min-width:320px;
  background:#7d9ab8;
  color:#fffaf2;
  font-size:1em;
}

.chapter-end-quiz .chapter-quiz-session{
  display:none;
}

@media(max-width:600px){
  .chapter-end-quiz .chapter-quiz-intro p{
    font-size:1em;
  }

  .chapter-end-quiz .chapter-quiz-start .qbtn{
    width:100%;
    min-width:0;
  }
}


/* ===== LANGUAGE TOGGLE: Paper 1-style single button ===== */
.lang-toggle-btn{
  position:absolute;
  right:150px;
  top:50%;
  transform:translateY(-50%);
  border:none;
  border-radius:999px;
  padding:7px 12px;
  font-size:.78em;
  font-weight:850;
  cursor:pointer;
  background:rgba(255,253,247,0.18);
  color:#fffdf7;
  border:1px solid rgba(255,255,255,0.24);
  box-shadow:0 8px 18px rgba(71,48,37,0.12);
  white-space:nowrap;
}
.lang-toggle-btn:hover{
  filter:brightness(1.08);
  transform:translateY(calc(-50% - 1px));
}
#google_translate_element{
  position:absolute;
  width:1px;
  height:1px;
  overflow:hidden;
  opacity:0;
  pointer-events:none;
}
.goog-te-banner-frame.skiptranslate,
.goog-te-banner-frame,
.skiptranslate iframe,
.goog-te-menu-frame,
.goog-te-ftab-frame,
.VIpgJd-ZVi9od-ORHb-OEVmcd,
.VIpgJd-ZVi9od-ORHb,
.goog-te-gadget-icon,
.goog-logo-link,
.goog-te-gadget span{
  display:none !important;
}
.goog-te-gadget{
  font-size:0 !important;
}
body{
  top:0 !important;
}
html{
  margin-top:0 !important;
}
iframe.goog-te-banner-frame{
  display:none !important;
}
iframe[src*="translate.google"],
iframe[name*="goog"],
iframe[id*="goog"],
iframe[title="Language Translate Widget"],
iframe[title="Google Translate"]{
  display:none !important;
  visibility:hidden !important;
  height:0 !important;
  width:0 !important;
  border:0 !important;
}
@media(max-width:760px){
  .lang-toggle-btn{
    position:static;
    transform:none;
    font-size:.72em;
    padding:7px 10px;
    flex-shrink:0;
  }
  .lang-toggle-btn:hover{
    transform:translateY(-1px);
  }
}
.quiz-mode-box{
  text-align:center;
  padding:22px 18px;
}
.quiz-mode-box p{
  max-width:1100px;
  margin:0 auto 18px;
  font-size:1.08em;
  color:#4a3a35;
  font-weight:700;
}
.quiz-mode-actions{
  display:flex;
  justify-content:center;
  gap:14px;
  flex-wrap:wrap;
}
.quiz-mode-actions .qbtn{
  min-width:260px;
  color:#fffaf2;
}
@media(max-width:760px){
  .nav-top{
    flex-wrap:wrap;
  }
  .quiz-mode-actions .qbtn{
    width:100%;
    min-width:0;
  }
}



/* ===== FINAL FIX: Readable Calculation Answer Layout ===== */
.calc-solution{
  margin-top:10px;
  padding:16px 16px 14px;
  border-radius:18px;
  background:linear-gradient(180deg,#fffdf7 0%,#f6fbf6 100%);
  border:1px solid rgba(136,168,154,0.32);
  box-shadow:0 8px 18px rgba(82,66,52,0.05);
}
.calc-kicker{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  margin-bottom:8px;
  padding:5px 11px;
  border-radius:999px;
  background:#e7f3ea;
  color:#41604f;
  font-size:.84em;
  font-weight:900;
  letter-spacing:.02em;
}
.calc-qtitle{
  margin-bottom:10px;
  color:#3f342e;
  font-size:1.06em;
  font-weight:900;
}
.calc-answer-pill{
  display:inline-block;
  margin-bottom:12px;
  padding:8px 12px;
  border-radius:14px;
  background:#fff3e9;
  border:1px solid rgba(208,160,122,0.30);
  color:#5a4032;
  font-weight:800;
}
.calc-grid{
  display:flex;
  flex-direction:column;
  gap:8px;
  margin:0 0 12px;
}
.calc-row{
  display:grid;
  grid-template-columns:minmax(108px,145px) 1fr;
  gap:10px;
  align-items:start;
  padding:10px 11px;
  border-radius:14px;
  background:#fffdf8;
  border:1px solid rgba(181,158,140,0.18);
}
.calc-stage{
  color:#55786c;
  font-weight:900;
  line-height:1.45;
}
.calc-working{
  color:#3f342e;
  line-height:1.58;
  font-weight:650;
}
.calc-line{
  margin:2px 0;
  overflow-wrap:anywhere;
}
.calc-row:last-child{
  background:#eef7f0;
  border-color:rgba(136,168,154,0.34);
}
.calc-row:last-child .calc-stage,
.calc-row:last-child .calc-working{
  font-weight:900;
}
.calc-reason{
  margin-top:4px;
  padding:11px 12px;
  border-left:5px solid #88a89a;
  border-radius:0 14px 14px 0;
  background:#eff7f2;
  color:#3f342e;
  line-height:1.6;
}
@media(max-width:700px){
  .calc-row{
    grid-template-columns:1fr;
    gap:4px;
  }
}



/* ===== CASE SCENARIO REAL TABLE FIX ===== */
.case-table-wrap{
  width:100%;
  overflow-x:auto;
  margin:14px 0 4px;
  border-radius:18px;
}
.case-data-table{
  min-width:560px;
  margin:0 !important;
}
.case-data-table th,
.case-data-table td{
  white-space:nowrap;
  vertical-align:middle;
}
.case-data-table th:first-child,
.case-data-table td:first-child{
  font-weight:850;
}
@media(max-width:760px){
  .case-data-table{
    min-width:520px;
    font-size:.88em;
  }
}



/* ===== FORMULA SHEET ===== */
.formula-sheet-card{
  padding:22px;
}
.formula-sheet-intro{
  margin:0 0 16px;
  color:#4f433c;
  line-height:1.65;
}
.formula-sheet-wrap{
  width:100%;
  overflow-x:auto;
  border-radius:22px;
  border:1px solid rgba(155,106,74,0.16);
  background:rgba(255,253,247,0.92);
  box-shadow:0 16px 34px rgba(82,66,52,0.08);
}
.formula-sheet-table{
  width:100%;
  min-width:980px;
  border-collapse:collapse;
  table-layout:fixed;
}
.formula-sheet-table th,
.formula-sheet-table td{
  border:1px solid rgba(117,93,77,0.28);
  padding:14px 16px;
  vertical-align:top;
}
.formula-sheet-table thead th{
  background:rgba(217,234,211,0.86);
  color:#3f342e;
  text-align:left;
  font-weight:900;
}
.formula-sheet-table .formula-number{
  width:62px;
  text-align:center;
  font-weight:900;
  color:#5a493f;
  background:rgba(249,244,234,0.78);
}
.formula-entry-title{
  font-size:1.03em;
  font-weight:900;
  color:#3f342e;
  margin-bottom:8px;
}
.formula-math{
  font-size:1.02em;
  line-height:1.55;
  overflow-x:auto;
  overflow-y:hidden;
  padding:6px 0;
}
.formula-notes{
  margin-top:8px;
  color:#54473f;
  line-height:1.62;
}
.formula-notes:empty{
  display:none;
}
.formula-source-note{
  margin-top:14px;
  font-size:.95em;
  color:#5c5048;
  line-height:1.55;
}
mjx-container{
  overflow-x:auto;
  overflow-y:hidden;
  max-width:100%;
}
@media(max-width:900px){
  .formula-sheet-table{
    min-width:820px;
  }
  .formula-math{
    font-size:.96em;
  }
}

`;

  var chapters = [
    {
      id: "ch1",
      short: "Chapter 1",
      topic: "Macroeconomic Analysis",
      title: "Macroeconomic Analysis and Asset Price Drivers",
      subtitle: "Economy, policy, indicators, and investor behaviour",
      emoji: "📊",
      cardDesc: "GDP, inflation, fiscal policy, monetary policy, economic indicators, and behavioural biases.",
      sections: [
        {
          title: "1.1 Macroeconomic Analysis and Policy Tools",
          html: `
            <p><strong>Macroeconomic analysis</strong> studies the whole economy, including GDP growth, inflation, unemployment, interest rates, liquidity, fiscal policy, monetary policy, and exchange rates.</p>
            <div class="concept-box">
              <div class="icon-lbl">💡 Core idea</div>
              <p>Investment markets are affected by the economic cycle. Strong growth can support earnings and risk assets, while high inflation and rising rates can pressure both bonds and equities.</p>
            </div>
            <table class="tbl">
              <tr><th>Policy Type</th><th>Meaning</th><th>Market Impact</th></tr>
              <tr><td><strong>Fiscal Policy</strong></td><td>Government spending and taxation</td><td>Can stimulate or slow demand</td></tr>
              <tr><td><strong>Monetary Policy</strong></td><td>Central bank control of money supply, interest rates, or exchange rate</td><td>Affects liquidity, borrowing cost, FX, and asset prices</td></tr>
            </table>
          `
        },
        {
          title: "1.2 Impossible Trinity",
          html: `
            <p>The <strong>Impossible Trinity</strong> states that a country can only choose two of the following three policy objectives:</p>
            <ol>
              <li>Set independent interest rates</li>
              <li>Manage exchange rates</li>
              <li>Allow free capital movement</li>
            </ol>
            <div class="analogy-box">
              <div class="icon-lbl">🔗 Exam analogy</div>
              <p>Think of it as a three-option menu where the country can only pick two. Trying to maintain all three creates pressure and instability.</p>
            </div>
            <table class="tbl">
              <tr><th>Country</th><th>Policy Choice</th><th>Implication</th></tr>
              <tr><td><strong>United States</strong></td><td>Independent interest rates + free capital movement</td><td>USD exchange rate is market-determined</td></tr>
              <tr><td><strong>Singapore</strong></td><td>Managed exchange rate + free capital movement</td><td>Domestic interest rates are influenced by global rates and SGD expectations</td></tr>
            </table>
          `
        },
        {
          title: "1.3 Economic Indicators",
          html: `
            <p>Economic indicators help investors assess where the economy is in the business cycle.</p>
            <table class="tbl">
              <tr><th>Indicator Type</th><th>Meaning</th><th>Examples</th></tr>
              <tr><td><strong>Leading</strong></td><td>Predict future activity</td><td>Stock indices, building permits, new orders, consumer confidence</td></tr>
              <tr><td><strong>Coincident</strong></td><td>Move with the economy</td><td>GDP, employment, industrial production, retail sales</td></tr>
              <tr><td><strong>Lagging</strong></td><td>Confirm past trends</td><td>Unemployment rate, CPI, lending rates</td></tr>
            </table>
            <div class="tip-box">
              <div class="icon-lbl">✅ Study tip</div>
              <p>At turning points, leading indicators are important. In mid-to-late cycle conditions, lagging indicators help confirm inflation and employment trends.</p>
            </div>
          `
        },
        {
          title: "1.4 Behavioural Biases",
          html: `
            <p>Investor behaviour can move prices away from fundamentals.</p>
            <ul>
              <li><strong>Herd instinct:</strong> following the crowd without independent analysis.</li>
              <li><strong>Overconfidence bias:</strong> overestimating one’s ability to pick investments.</li>
              <li><strong>Loss aversion:</strong> feeling losses more strongly than equivalent gains.</li>
              <li><strong>Representativeness bias:</strong> assuming a current situation will behave like a past pattern.</li>
            </ul>
            <div class="warning-box">
              <div class="icon-lbl">⚠️ Exam trap</div>
              <p>If the question describes someone buying because prices have already risen and others are buying, the likely answer is <strong>herd instinct</strong>.</p>
            </div>
          `
        }
      ]
    },
    {
      id: "ch2",
      short: "Chapter 2",
      topic: "Portfolio Management",
      title: "Portfolio Management and Performance Measurement",
      subtitle: "Planning, execution, monitoring, returns, and risk-adjusted ratios",
      emoji: "📈",
      cardDesc: "Portfolio theory, efficient frontier, return measurement, and risk-adjusted performance ratios.",
      sections: [
        {
          title: "2.1 Portfolio Theory and Efficient Frontier",
          html: `
            <p><strong>Portfolio theory</strong> explains how combining assets with imperfect correlation can reduce overall risk.</p>
            <div class="concept-box">
              <div class="icon-lbl">💡 Core idea</div>
              <p>The efficient frontier shows portfolios that provide the highest expected return for each level of risk.</p>
            </div>
            <ul>
              <li>Portfolios on the efficient frontier are efficient.</li>
              <li>Portfolios below the frontier are suboptimal.</li>
              <li>Diversification works best when asset correlations are low or negative.</li>
            </ul>
          `
        },
        {
          title: "2.2 Portfolio Management Process",
          html: `
            <table class="tbl">
              <tr><th>Stage</th><th>Main Activities</th></tr>
              <tr><td><strong>Planning</strong></td><td>Understand client objectives, risk tolerance, constraints, liquidity needs, and time horizon</td></tr>
              <tr><td><strong>Execution</strong></td><td>Set strategic asset allocation, tactical asset allocation, select securities, and execute trades</td></tr>
              <tr><td><strong>Monitoring</strong></td><td>Review performance, rebalance, and update the portfolio as circumstances change</td></tr>
            </table>
          `
        },
        {
          title: "2.3 Return Measures",
          html: `
            <p><strong>Simple Return</strong> = (Ending Value − Beginning Value + Income) / Beginning Value.</p>
            <table class="tbl">
              <tr><th>Measure</th><th>Best Used For</th></tr>
              <tr><td><strong>Time-Weighted Return</strong></td><td>Evaluating fund manager skill because it removes external cash-flow timing effects</td></tr>
              <tr><td><strong>Dollar-Weighted Return / IRR</strong></td><td>Measuring investor experience because it includes cash-flow timing</td></tr>
            </table>
            <div class="tip-box">
              <div class="icon-lbl">✅ Exam shortcut</div>
              <p>Use <strong>TWR</strong> for manager performance. Use <strong>IRR/DWR</strong> for private equity or irregular cash flows.</p>
            </div>
          `
        },
        {
          title: "2.4 Risk-Adjusted Performance",
          html: `
            <table class="tbl">
              <tr><th>Ratio</th><th>Risk Measure</th><th>Use</th></tr>
              <tr><td><strong>Sharpe Ratio</strong></td><td>Total risk / standard deviation</td><td>Return per unit of total risk</td></tr>
              <tr><td><strong>Treynor Ratio</strong></td><td>Beta / systematic risk</td><td>Return per unit of market risk</td></tr>
              <tr><td><strong>Sortino Ratio</strong></td><td>Downside deviation</td><td>Return per unit of downside risk</td></tr>
            </table>
          `
        }
      ]
    },
    {
      id: "ch3",
      short: "Chapter 3",
      topic: "Foreign Exchange",
      title: "Foreign Exchange",
      subtitle: "FX quotes, forwards, NDFs, and currency risk",
      emoji: "💱",
      cardDesc: "FX quotations, bid-ask spread, forward premium/discount, NDFs, and FX risk types.",
      sections: [
        {
          title: "3.1 FX Quotations",
          html: `
            <p>FX rates are quoted as <strong>Base Currency / Quote Currency</strong>.</p>
            <div class="concept-box">
              <p><strong>USD/SGD = 1.3500</strong> means 1 USD costs 1.3500 SGD.</p>
            </div>
            <ul>
              <li><strong>Bid:</strong> dealer buys the base currency.</li>
              <li><strong>Ask:</strong> dealer sells the base currency.</li>
              <li><strong>Spread:</strong> ask price minus bid price.</li>
            </ul>
          `
        },
        {
          title: "3.2 Forward Premium and Discount",
          html: `
            <table class="tbl">
              <tr><th>Interest Rate Relationship</th><th>Forward Effect</th></tr>
              <tr><td>Base currency interest rate lower than quote currency rate</td><td>Base currency forward trades at premium</td></tr>
              <tr><td>Base currency interest rate higher than quote currency rate</td><td>Base currency forward trades at discount</td></tr>
            </table>
            <div class="tip-box">
              <div class="icon-lbl">✅ Key point</div>
              <p>Forward points mainly reflect the interest-rate differential between two currencies.</p>
            </div>
          `
        },
        {
          title: "3.3 Types of FX Risk",
          html: `
            <table class="tbl">
              <tr><th>Risk Type</th><th>Meaning</th></tr>
              <tr><td><strong>Transaction Risk</strong></td><td>Risk from settling future foreign-currency cash flows</td></tr>
              <tr><td><strong>Translation Risk</strong></td><td>Risk from converting foreign assets/liabilities into reporting currency</td></tr>
              <tr><td><strong>Economic Risk</strong></td><td>Long-term FX impact on competitiveness and cash flows</td></tr>
            </table>
          `
        },
        {
          title: "3.4 Non-Deliverable Forwards",
          html: `
            <p>A <strong>Non-Deliverable Forward (NDF)</strong> is an offshore FX forward used for restricted currencies.</p>
            <ul>
              <li>Cash-settled, usually in USD.</li>
              <li>No physical delivery of restricted currency.</li>
              <li>Used for currencies such as CNY, INR, and IDR.</li>
            </ul>
            <div class="warning-box">
              <div class="icon-lbl">⚠️ Exam trap</div>
              <p>NDF settlement is based on the difference between the contracted forward rate and the fixing rate.</p>
            </div>
          `
        }
      ]
    },
    {
      id: "ch4",
      short: "Chapter 4",
      topic: "Fixed Income",
      title: "Fixed Income",
      subtitle: "Bond pricing, duration, yield, callable bonds, and bond risks",
      emoji: "🏦",
      cardDesc: "Bond price and yield, duration, clean vs dirty price, and key bond risks.",
      sections: [
        {
          title: "4.1 Bond Price and Yield",
          html: `
            <div class="concept-box">
              <div class="icon-lbl">💡 Core relationship</div>
              <p>Bond prices and yields move in opposite directions.</p>
            </div>
            <ul>
              <li>When market interest rates rise, existing bond prices fall.</li>
              <li>When market interest rates fall, existing bond prices rise.</li>
              <li>A bond trading below par is at a discount, so its YTM is normally higher than its coupon rate.</li>
            </ul>
          `
        },
        {
          title: "4.2 Duration",
          html: `
            <p><strong>Duration</strong> measures a bond’s sensitivity to interest-rate changes.</p>
            <table class="tbl">
              <tr><th>Factor</th><th>Effect on Duration</th></tr>
              <tr><td>Longer maturity</td><td>Higher duration</td></tr>
              <tr><td>Higher coupon</td><td>Lower duration</td></tr>
              <tr><td>Lower yield</td><td>Higher duration</td></tr>
            </table>
          `
        },
        {
          title: "4.3 Clean Price and Dirty Price",
          html: `
            <div class="concept-box">
              <p><strong>Dirty Price = Clean Price + Accrued Interest</strong></p>
            </div>
            <ul>
              <li>Clean price is the quoted market price.</li>
              <li>Dirty price is the actual settlement price paid by the buyer.</li>
              <li>Accrued interest compensates the seller for holding the bond since the last coupon date.</li>
            </ul>
          `
        },
        {
          title: "4.4 Bond Risks",
          html: `
            <table class="tbl">
              <tr><th>Risk</th><th>Meaning</th></tr>
              <tr><td>Interest-rate risk</td><td>Bond price falls when market rates rise</td></tr>
              <tr><td>Credit/default risk</td><td>Issuer may fail to pay coupon or principal</td></tr>
              <tr><td>Reinvestment risk</td><td>Coupons may be reinvested at lower rates</td></tr>
              <tr><td>Call risk</td><td>Issuer may redeem early when rates fall</td></tr>
              <tr><td>Inflation risk</td><td>Real return is eroded by inflation</td></tr>
            </table>
          `
        }
      ]
    },
    {
      id: "ch5",
      short: "Chapter 5",
      topic: "Equity Analysis",
      title: "Equity Analysis",
      subtitle: "Shares, rights issues, valuation ratios, and investment styles",
      emoji: "📉",
      cardDesc: "Common and preference shares, rights issues, valuation ratios, and investment styles.",
      sections: [
        {
          title: "5.1 Common Shares and Preference Shares",
          html: `
            <table class="tbl">
              <tr><th>Feature</th><th>Common Shares</th><th>Preference Shares</th></tr>
              <tr><td>Voting rights</td><td>Usually yes</td><td>Usually no</td></tr>
              <tr><td>Dividends</td><td>Variable</td><td>Usually fixed</td></tr>
              <tr><td>Claim</td><td>Residual claim</td><td>Priority over common shares</td></tr>
              <tr><td>Upside</td><td>Higher potential</td><td>Usually limited</td></tr>
            </table>
          `
        },
        {
          title: "5.2 Rights Issue",
          html: `
            <p>A <strong>rights issue</strong> gives existing shareholders the right to buy more shares, usually at a discount.</p>
            <div class="tip-box">
              <div class="icon-lbl">✅ Key purpose</div>
              <p>It allows the company to raise capital while giving existing shareholders a chance to avoid dilution.</p>
            </div>
          `
        },
        {
          title: "5.3 Valuation Ratios",
          html: `
            <table class="tbl">
              <tr><th>Ratio</th><th>Formula / Meaning</th></tr>
              <tr><td>P/E Ratio</td><td>Share Price / Earnings Per Share</td></tr>
              <tr><td>Forward P/E</td><td>Uses forecast earnings</td></tr>
              <tr><td>Historical P/E</td><td>Uses past earnings</td></tr>
              <tr><td>PEG Ratio</td><td>P/E divided by growth rate</td></tr>
            </table>
          `
        },
        {
          title: "5.4 Investment Styles",
          html: `
            <ul>
              <li><strong>Value investing:</strong> buying stocks below intrinsic value.</li>
              <li><strong>Growth investing:</strong> focusing on high expected earnings growth.</li>
              <li><strong>Sector rotation:</strong> shifting sectors based on the business cycle.</li>
              <li><strong>Passive investing:</strong> tracking an index.</li>
              <li><strong>Active investing:</strong> trying to outperform through selection or timing.</li>
            </ul>
          `
        }
      ]
    },
    {
      id: "ch6",
      short: "Chapter 6",
      topic: "Mutual Funds and ETFs",
      title: "Funds, ETFs and Performance Ratios",
      subtitle: "Open-end funds, closed-end funds, ETFs, pricing, and fees",
      emoji: "📚",
      cardDesc: "Fund structures, forward pricing, ETFs, NAV, and fee treatment.",
      sections: [
        {
          title: "6.1 Open-End and Closed-End Funds",
          html: `
            <table class="tbl">
              <tr><th>Fund Type</th><th>Features</th></tr>
              <tr><td>Open-end fund</td><td>Investors subscribe and redeem at NAV</td></tr>
              <tr><td>Closed-end fund</td><td>Fixed number of shares traded on exchange; may trade at premium or discount to NAV</td></tr>
            </table>
          `
        },
        {
          title: "6.2 Forward Pricing",
          html: `
            <p><strong>Forward pricing</strong> means the NAV is determined after the investor places the subscription or redemption order.</p>
            <div class="tip-box">
              <div class="icon-lbl">✅ Why it matters</div>
              <p>Forward pricing prevents investors from exploiting known or stale prices.</p>
            </div>
          `
        },
        {
          title: "6.3 ETFs",
          html: `
            <ul>
              <li>ETFs trade on exchanges.</li>
              <li>They usually track an index.</li>
              <li>They may invest in equities, bonds, commodities, or other assets.</li>
              <li>Inverse ETFs provide one-day inverse performance and are not suitable for long-term hedging.</li>
            </ul>
          `
        },
        {
          title: "6.4 Fees and NAV",
          html: `
            <table class="tbl">
              <tr><th>Fee</th><th>Treatment</th></tr>
              <tr><td>Management fee</td><td>Deducted from fund assets before NAV</td></tr>
              <tr><td>Custody fee</td><td>Deducted from fund assets before NAV</td></tr>
              <tr><td>Sales charge</td><td>Paid separately by investor at purchase</td></tr>
              <tr><td>Performance fee</td><td>May apply if performance exceeds benchmark or high-water mark</td></tr>
            </table>
          `
        }
      ]
    },
    {
      id: "ch7",
      short: "Chapter 7",
      topic: "Alternative Investments",
      title: "Alternative Investments",
      subtitle: "Private equity, REITs, hedge funds, SPACs, and passion assets",
      emoji: "🏗️",
      cardDesc: "Private equity, REITs, hedge funds, SPACs, and passion investment risks.",
      sections: [
        {
          title: "7.1 Private Equity and the J-Curve",
          html: `
            <p>Private equity invests in private companies or takes public companies private.</p>
            <div class="concept-box">
              <div class="icon-lbl">💡 J-curve</div>
              <p>Private equity funds often show negative returns in early years due to fees and capital calls, then improve when investments mature and are exited.</p>
            </div>
          `
        },
        {
          title: "7.2 REITs",
          html: `
            <p>A <strong>Real Estate Investment Trust (REIT)</strong> holds income-producing real estate assets.</p>
            <ul>
              <li>Investors do not directly own the properties.</li>
              <li>REITs are assessed using dividend yield, occupancy, leverage, and price-to-NAV.</li>
            </ul>
          `
        },
        {
          title: "7.3 Hedge Funds and SPACs",
          html: `
            <table class="tbl">
              <tr><th>Product</th><th>Key Features</th></tr>
              <tr><td>Hedge fund</td><td>Flexible strategies such as long-short, arbitrage, global macro, and event-driven investing</td></tr>
              <tr><td>SPAC</td><td>Blank-check company listed to acquire a private business; investors have liquidity and voting rights</td></tr>
            </table>
          `
        },
        {
          title: "7.4 Passion Investments",
          html: `
            <p>Passion investments include art, wine, watches, classic cars, and collectibles.</p>
            <div class="warning-box">
              <div class="icon-lbl">⚠️ Key risks</div>
              <p>Main risks include liquidity risk, damage risk, storage cost, subjective valuation, and narrow buyer base.</p>
            </div>
          `
        }
      ]
    },
    {
      id: "ch8",
      short: "Chapter 8",
      topic: "Derivatives",
      title: "Derivatives",
      subtitle: "Forwards, futures, options, swaps, and CDS",
      emoji: "🧮",
      cardDesc: "Forwards, futures, options, swaps, CDS, and derivative payoff basics.",
      sections: [
        {
          title: "8.1 Forwards and Futures",
          html: `
            <table class="tbl">
              <tr><th>Feature</th><th>Forwards</th><th>Futures</th></tr>
              <tr><td>Trading venue</td><td>OTC</td><td>Exchange-traded</td></tr>
              <tr><td>Terms</td><td>Customised</td><td>Standardised</td></tr>
              <tr><td>Counterparty risk</td><td>Higher</td><td>Reduced by clearing house</td></tr>
              <tr><td>Settlement</td><td>At maturity</td><td>Daily mark-to-market</td></tr>
            </table>
          `
        },
        {
          title: "8.2 Options",
          html: `
            <ul>
              <li><strong>Call option:</strong> right to buy the underlying at the strike price.</li>
              <li><strong>Put option:</strong> right to sell the underlying at the strike price.</li>
              <li><strong>Buyer:</strong> pays premium and has limited loss.</li>
              <li><strong>Seller:</strong> receives premium but may face large risk.</li>
            </ul>
            <div class="concept-box">
              <p><strong>Option Premium = Intrinsic Value + Time Value</strong></p>
            </div>
          `
        },
        {
          title: "8.3 Swaps",
          html: `
            <p>An <strong>interest-rate swap</strong> exchanges fixed and floating interest payments.</p>
            <ul>
              <li>The notional principal is normally not exchanged.</li>
              <li>Used to hedge or transform interest-rate exposure.</li>
              <li>A borrower with floating-rate debt may swap to fixed payments.</li>
            </ul>
          `
        },
        {
          title: "8.4 Credit Default Swaps",
          html: `
            <p>A <strong>Credit Default Swap (CDS)</strong> acts like credit protection.</p>
            <table class="tbl">
              <tr><th>Party</th><th>Role</th></tr>
              <tr><td>CDS buyer</td><td>Pays periodic premium and receives protection</td></tr>
              <tr><td>CDS seller</td><td>Receives premium and compensates buyer if credit event occurs</td></tr>
            </table>
          `
        }
      ]
    },
    {
      id: "ch9",
      short: "Chapter 9",
      topic: "Structured Products",
      title: "Structured Products",
      subtitle: "DCIs, ELNs, accumulators, and payoff risk",
      emoji: "🧩",
      cardDesc: "Dual currency investments, ELNs, accumulators, and structured payoff risks.",
      sections: [
        {
          title: "9.1 Dual Currency Investment",
          html: `
            <p>A <strong>Dual Currency Investment (DCI)</strong> is an enhanced-yield deposit with FX risk.</p>
            <ul>
              <li>The investor may receive an alternate currency at maturity.</li>
              <li>Suitable only if the investor does not mind receiving that currency.</li>
              <li>The investor is effectively taking FX conversion risk for higher yield.</li>
            </ul>
          `
        },
        {
          title: "9.2 Equity-Linked Note",
          html: `
            <p>An <strong>Equity-Linked Note (ELN)</strong> pays enhanced yield but exposes the investor to equity downside.</p>
            <ul>
              <li>If the stock stays above strike, investor receives principal plus yield.</li>
              <li>If the stock falls below strike, investor may receive shares instead of cash.</li>
              <li>The investor is effectively selling a put option.</li>
            </ul>
          `
        },
        {
          title: "9.3 Accumulators",
          html: `
            <p>An <strong>accumulator</strong> allows the investor to buy shares periodically at a strike price.</p>
            <div class="warning-box">
              <div class="icon-lbl">⚠️ Main danger</div>
              <p>If the share price falls below the strike, the investor may have to buy double the amount. This can create large losses.</p>
            </div>
            <p>Accumulators are generally suitable only for <strong>mildly bullish</strong> investors who understand the risk.</p>
          `
        },
        {
          title: "9.4 Worst-of Basket and Correlation",
          html: `
            <p>In a worst-of basket ELN, payoff depends on the worst-performing underlying.</p>
            <div class="tip-box">
              <div class="icon-lbl">✅ Correlation effect</div>
              <p>Lower correlation increases the chance that one stock performs badly, so the product is riskier and usually offers a higher coupon.</p>
            </div>
          `
        }
      ]
    },
    {
      id: "ch10",
      short: "Chapter 10",
      topic: "Credit and Leverage",
      title: "Credit and Leverage",
      subtitle: "Loanable value, margin, collateral, and leverage risk",
      emoji: "💳",
      cardDesc: "Loanable value, margin levels, leverage, collateral erosion, and borrowing risks.",
      sections: [
        {
          title: "10.1 Loanable Value",
          html: `
            <p><strong>Loanable value</strong> is the percentage of collateral value that the bank is willing to lend against.</p>
            <table class="tbl">
              <tr><th>Collateral Type</th><th>Typical Loanable Value</th></tr>
              <tr><td>Cash</td><td>High, often close to 100%</td></tr>
              <tr><td>Government bonds</td><td>High</td></tr>
              <tr><td>Corporate bonds</td><td>Medium, depending on credit rating and liquidity</td></tr>
              <tr><td>Equities</td><td>Lower due to market volatility</td></tr>
            </table>
          `
        },
        {
          title: "10.2 Margin Levels",
          html: `
            <table class="tbl">
              <tr><th>Margin Level</th><th>Meaning</th></tr>
              <tr><td>Initial margin</td><td>Required to open the position</td></tr>
              <tr><td>Maintenance margin</td><td>Minimum margin needed to keep the position open</td></tr>
              <tr><td>Close-out margin</td><td>Level where the bank may liquidate the position</td></tr>
            </table>
          `
        },
        {
          title: "10.3 Why HNWIs Borrow",
          html: `
            <ul>
              <li>To obtain liquidity without selling investments.</li>
              <li>To enhance returns through leverage.</li>
              <li>To hedge exposure using derivatives.</li>
              <li>To broaden investment opportunities.</li>
              <li>To enhance yield through margin-based strategies.</li>
            </ul>
            <div class="warning-box">
              <div class="icon-lbl">⚠️ Exam trap</div>
              <p>Business working capital is usually handled by corporate banking, not private banking credit.</p>
            </div>
          `
        },
        {
          title: "10.4 Leverage and Collateral Erosion",
          html: `
            <p>Leverage amplifies both gains and losses.</p>
            <div class="warning-box">
              <div class="icon-lbl">⚠️ Double impact</div>
              <p>During stress, asset prices may fall and banks may reduce loanable values. This creates collateral erosion and may trigger margin calls.</p>
            </div>
          `
        }
      ]
    }
  ];

var formulaSheetRows = [
  {
    "no": 1,
    "title": "Simple Returns",
    "formula": "\\[R_i=\\frac{V_E-V_B+I}{V_B}\\]",
    "notes": "Where, <strong>R<sub>i</sub></strong> = return on the investment; <strong>V<sub>E</sub></strong> = end value; <strong>V<sub>B</sub></strong> = beginning value; <strong>I</strong> = income such as dividends or interest received."
  },
  {
    "no": 2,
    "title": "Time Weighted Rate of Return",
    "formula": "\\[\\operatorname{TWR}=\\left[\\left(1+\\frac{M_1-M_0}{M_0}\\right)\\times\\left(1+\\frac{M_2-(M_1+C_1)}{M_1+C_1}\\right)\\times\\cdots\\times\\left(1+\\frac{M_n-(M_{n-1}+C_{n-1})}{M_{n-1}+C_{n-1}}\\right)\\right]-1\\]",
    "notes": "Where, <strong>M<sub>0</sub></strong> = initial portfolio value; <strong>C<sub>t</sub></strong> = net external flow into the portfolio at the beginning of period t; <strong>M<sub>t</sub></strong> = portfolio value at the end of sub-period t immediately before external flow C<sub>t</sub>; <strong>M<sub>n</sub></strong> = portfolio value at end of period."
  },
  {
    "no": 3,
    "title": "Annualized Return",
    "formula": "\\[\\text{Annualized returns}=\\prod_{i=1}^{n}(1+\\text{Total Return})^{1/n}-1\\]",
    "notes": "Where, <strong>n</strong> = number of years."
  },
  {
    "no": 4,
    "title": "Expected Return",
    "formula": "\\[\\begin{aligned}E(R_i)&=\\sum_{i=1}^{N}(\\text{Probability of Return})(\\text{Possible Return})\\\\&=\\sum_{i=1}^{N}(P_i)(R_i)\\end{aligned}\\]",
    "notes": "Where, <strong>P<sub>i</sub></strong> is the probability of event i associated with return R<sub>i</sub>; <strong>N</strong> is the total number of outcomes."
  },
  {
    "no": 5,
    "title": "Portfolio Returns",
    "formula": "\\[R_p=\\sum_{i=1}^{n}(w_i)(r_i)\\]",
    "notes": "Where, <strong>R<sub>p</sub></strong> = actual or expected return on the portfolio; <strong>w<sub>i</sub></strong> = portfolio weight for the i<sup>th</sup> security; <strong>r<sub>i</sub></strong> = actual or expected return on the i<sup>th</sup> security; <strong>&Sigma;w<sub>i</sub> = 1.0</strong>."
  },
  {
    "no": 6,
    "title": "Performance Attribution to Asset Allocation",
    "formula": "\\[\\sum\\left[w_i\\times(\\text{Actual Weight}_i-\\text{Benchmark Weight}_i)\\times\\text{Benchmark Return}_i\\right]\\]",
    "notes": ""
  },
  {
    "no": 7,
    "title": "Performance Attribution to Security Selection",
    "formula": "\\[\\sum\\left[w_i\\times(\\text{Actual Return}_i-\\text{Benchmark Return}_i)\\times\\text{Actual Weight}_i\\right]\\]",
    "notes": ""
  },
  {
    "no": 8,
    "title": "Variance and Standard Deviation",
    "formula": "\\[\\begin{aligned}\\sigma^2&=\\sum_{i=1}^{n}(\\text{Probability})[\\text{Possible Return}-E(R_i)]^2\\\\ \\sigma^2&=\\sum_{i=1}^{n}(P_i)[R_i-E(R_i)]^2\\\\ \\text{Standard Deviation}&=\\sqrt{\\sigma^2}=\\sigma\\end{aligned}\\]",
    "notes": ""
  },
  {
    "no": 9,
    "title": "Coefficient of Variation",
    "formula": "\\[\\operatorname{CV}=\\frac{\\text{Standard Deviation of Returns}}{\\text{Expected Rate of Return}}=\\frac{\\sigma}{E(R)}\\]",
    "notes": ""
  },
  {
    "no": 10,
    "title": "Beta",
    "formula": "\\[\\beta_i=\\frac{\\operatorname{Cov}_{i,m}}{\\operatorname{Var}_m}\\]",
    "notes": ""
  },
  {
    "no": 11,
    "title": "Portfolio Risk",
    "formula": "\\[\\sigma_p=\\sqrt{w_1^2\\sigma_1^2+w_2^2\\sigma_2^2+2w_1w_2\\rho_{1,2}\\sigma_1\\sigma_2}\\]",
    "notes": "Where, <strong>w<sub>1</sub></strong> and <strong>w<sub>2</sub></strong> = portfolio weights for securities 1 and 2; <strong>&sigma;<sub>1</sub></strong> and <strong>&sigma;<sub>2</sub></strong> = standard deviations; <strong>&rho;<sub>1,2</sub></strong> = correlation coefficient."
  },
  {
    "no": 12,
    "title": "Future Value",
    "formula": "\\[\\operatorname{FV}=P(1+r)^t\\]",
    "notes": "Where, <strong>P</strong> = principal; <strong>r</strong> = rate of return; <strong>t</strong> = number of periods."
  },
  {
    "no": 13,
    "title": "Present Value",
    "formula": "\\[\\operatorname{PV}=\\frac{P}{(1+r)^t}\\]",
    "notes": "Where, <strong>P</strong> = principal; <strong>r</strong> = rate of return; <strong>t</strong> = number of periods."
  },
  {
    "no": 14,
    "title": "Sharpe Ratio",
    "formula": "\\[\\text{Sharpe Ratio}=\\frac{R_p-R_f}{\\sigma_p}\\]",
    "notes": "Where, <strong>R<sub>p</sub></strong> = expected return on security or portfolio; <strong>R<sub>f</sub></strong> = risk-free rate; <strong>&sigma;<sub>p</sub></strong> = standard deviation of the portfolio."
  },
  {
    "no": 15,
    "title": "Sortino Ratio",
    "formula": "\\[\\text{Sortino Ratio}=\\frac{R_p-R_f}{\\sigma_d}\\]",
    "notes": "Where, <strong>R<sub>p</sub></strong> = portfolio return; <strong>R<sub>f</sub></strong> = risk-free rate; <strong>&sigma;<sub>d</sub></strong> = standard deviation of negative asset returns."
  },
  {
    "no": 16,
    "title": "Treynor Ratio",
    "formula": "\\[\\text{Treynor Ratio}=\\frac{R_p-R_f}{\\beta_p}\\]",
    "notes": "Where, <strong>R<sub>p</sub></strong> = portfolio return; <strong>R<sub>f</sub></strong> = risk-free rate; <strong>&beta;<sub>p</sub></strong> = beta of the portfolio."
  },
  {
    "no": 17,
    "title": "Forward Rates",
    "formula": "\\[\\text{Forward Exchange Rate}=\\text{Spot rate}\\pm\\text{Forward points}\\]",
    "notes": ""
  },
  {
    "no": 18,
    "title": "FX Gain/Loss",
    "formula": "\\[\\begin{aligned}\\text{Gain/Loss in Quote Currency}&=\\text{Amount of Base Currency}\\times(\\text{FX Rate}_2-\\text{FX Rate}_1)\\\\ \\text{Gain/Loss in Base Currency}&=\\frac{\\text{Amount of Base Currency}\\times(\\text{FX Rate}_2-\\text{FX Rate}_1)}{\\text{FX Rate}_2}\\end{aligned}\\]",
    "notes": "The amount of base currency is positive for a long position and negative for a short position."
  },
  {
    "no": 19,
    "title": "FX Margin",
    "formula": "\\[\\text{FX Margin}=\\frac{\\text{Net Open Position}}{\\text{Cash Margin}-\\text{Unrealised Loss}}\\]",
    "notes": "The Net Open Position, Cash Margin, and Unrealised Loss are denominated in the same currency."
  },
  {
    "no": 20,
    "title": "Interest Rate Parity",
    "formula": "\\[F=S\\times\\frac{1+R_c\\left(\\frac{n}{360}\\right)}{1+R_b\\left(\\frac{n}{360}\\right)}\\]",
    "notes": "Where, <strong>F</strong> = forward rate; <strong>S</strong> = spot rate; <strong>R<sub>c</sub></strong> = annualised interest rate of counter-currency; <strong>R<sub>b</sub></strong> = annualised interest rate of base currency; <strong>n</strong> = number of days."
  },
  {
    "no": 21,
    "title": "Yield Value of Money Market Securities",
    "formula": "\\[\\begin{aligned}Y&=\\frac{\\text{Face value}-\\text{Purchase Price}}{\\text{Face value}}\\times\\frac{\\text{No. of Days in a Year}}{\\text{No. of Days to Maturity}}\\\\&=\\frac{D}{F}\\times\\frac{360}{t}\\end{aligned}\\]",
    "notes": "Where, <strong>Y</strong> = annualised yield on a bank discount basis; <strong>D</strong> = dollar discount; <strong>F</strong> = face value; <strong>t</strong> = days remaining to maturity."
  },
  {
    "no": 22,
    "title": "Bond Price",
    "formula": "\\[P_0=\\sum_{t=1}^{n}\\frac{\\text{Coupons}}{(1+\\text{YTM})^t}+\\frac{\\text{Par Value}}{(1+\\text{YTM})^t}\\]",
    "notes": "Where, <strong>P</strong> = price of bond; <strong>YTM</strong> = yield to maturity; <strong>T</strong> = end of period t; <strong>N</strong> = number of payments."
  },
  {
    "no": 23,
    "title": "Price of a Perpetual Bond",
    "formula": "\\[\\text{Price of a perpetual bond}=\\frac{\\text{Annual Coupon}}{\\text{Discount Rate}}\\]",
    "notes": ""
  },
  {
    "no": 24,
    "title": "Dirty vs Clean Price",
    "formula": "\\[\\begin{aligned}\\text{Dirty Price}&=\\text{Clean Price}+\\text{Accrued Interest}\\\\ \\text{Accrued Interest}&=\\text{Coupon}\\times\\frac{\\text{DCS}}{E}\\end{aligned}\\]",
    "notes": "Where, <strong>DCS</strong> = days from the last bond coupon payment to settlement; <strong>E</strong> = total number of days in the interest period based on day count convention."
  },
  {
    "no": 25,
    "title": "Macaulay Duration",
    "formula": "\\[\\begin{aligned}\\text{Macaulay Duration}&=\\sum_{t=1}^{N}w_t t\\\\ w_t&=\\frac{\\frac{CF_t}{(1+\\text{YTM})^t}}{P}\\end{aligned}\\]",
    "notes": "Where, <strong>CF<sub>t</sub></strong> = cash flow at time t; <strong>P</strong> = price of the bond; <strong>N</strong> = number of payments."
  },
  {
    "no": 26,
    "title": "Modified Duration",
    "formula": "\\[\\text{Modified Duration}=\\frac{\\text{Macaulay Duration}}{1+\\text{YTM}}\\]",
    "notes": ""
  },
  {
    "no": 27,
    "title": "Approximate Change in Bond Price",
    "formula": "\\[\\frac{\\Delta P}{P}=(-\\text{Modified Duration})\\times\\Delta\\text{YTM}\\]",
    "notes": "Where, <strong>&Delta;YTM</strong> = change in yield to maturity."
  },
  {
    "no": 28,
    "title": "Total Stock Return",
    "formula": "\\[\\text{Total Stock Return}=\\text{Capital Gains Yield}+\\text{Dividend Yield}\\]",
    "notes": ""
  },
  {
    "no": 29,
    "title": "Price Earnings Ratio",
    "formula": "\\[\\begin{aligned}\\text{Historical P/E}&=\\frac{\\text{Market Price}}{\\text{Historical Earnings in the Past Year}}\\\\ \\text{Forward P/E}&=\\frac{\\text{Market Price}}{\\text{Forecast Earnings in the Coming Year}}\\\\ \\text{Earnings per share}&=\\frac{\\text{Net income}}{\\text{Number of common shares outstanding}}\\end{aligned}\\]",
    "notes": ""
  },
  {
    "no": 30,
    "title": "Price / Earnings to Growth Ratio",
    "formula": "\\[\\text{PEG}=\\frac{\\text{P/E}}{\\text{Growth}}\\]",
    "notes": ""
  },
  {
    "no": 31,
    "title": "Price to Book Value Ratio",
    "formula": "\\[\\text{P/B}=\\frac{\\text{Market Price Per Share}}{\\text{Book Value Per Share}}\\]",
    "notes": ""
  },
  {
    "no": 32,
    "title": "Price to Cash Flow Ratio",
    "formula": "\\[\\text{P/EBITDA}=\\frac{\\text{Market Price Per Share}}{\\text{EBITDA}}\\]",
    "notes": ""
  },
  {
    "no": 33,
    "title": "Current Ratio",
    "formula": "\\[\\text{Current Ratio}=\\frac{\\text{Current Assets}}{\\text{Current Liabilities}}\\]",
    "notes": ""
  },
  {
    "no": 34,
    "title": "Quick Ratio",
    "formula": "\\[\\text{Quick Ratio}=\\frac{\\text{Current Assets}-\\text{Inventory}}{\\text{Current Liabilities}}\\]",
    "notes": ""
  },
  {
    "no": 35,
    "title": "Total Asset Turnover Ratio",
    "formula": "\\[\\text{Total Asset}=\\frac{\\text{Net Sales}}{\\text{Average Total Assets}}\\]",
    "notes": ""
  },
  {
    "no": 36,
    "title": "Inventory Turnover Ratio",
    "formula": "\\[\\text{Inventory Turnover}=\\frac{\\text{Cost of Sales}}{\\text{Average Inventory}}\\]",
    "notes": ""
  },
  {
    "no": 37,
    "title": "Receivable Turnover Ratio",
    "formula": "\\[\\text{Receivable Turnover}=\\frac{\\text{Net Annual Sales}}{\\text{Average Receivables}}\\]",
    "notes": ""
  },
  {
    "no": 38,
    "title": "Average Receivable Collection Period",
    "formula": "\\[\\text{Average Receivables Collection Period}=\\frac{365}{\\text{Receivables Turnover}}\\]",
    "notes": ""
  },
  {
    "no": 39,
    "title": "Debt to Equity Ratio",
    "formula": "\\[\\text{Debt/Equity Ratio}=\\frac{\\text{Long-Term Debt}}{\\text{Total Equity}}\\]",
    "notes": ""
  },
  {
    "no": 40,
    "title": "Debt to Total Capital Ratio",
    "formula": "\\[\\text{Debt/Capital Ratio}=\\frac{\\text{Total Debt}}{\\text{Total Capital}}\\]",
    "notes": ""
  },
  {
    "no": 41,
    "title": "Interest Coverage Ratio",
    "formula": "\\[\\text{Interest Coverage}=\\frac{\\text{Net Income}+\\text{Interest Expense}+\\text{Taxes}}{\\text{Interest Expense}}\\]",
    "notes": ""
  },
  {
    "no": 42,
    "title": "Fixed Charge Coverage Ratio",
    "formula": "\\[\\text{Fixed Charge Coverage}=\\frac{\\text{EBIT}+\\text{Lease Payment}}{\\text{Interest Expense}+\\text{Lease Payments}+\\frac{\\text{Preference Dividends}}{1-\\text{Tax Rate}}}\\]",
    "notes": ""
  },
  {
    "no": 43,
    "title": "Gross Profit Margin Ratio",
    "formula": "\\[\\text{Gross Profit Margin}=\\frac{\\text{Gross Profit}}{\\text{Net Sales}}\\]",
    "notes": ""
  },
  {
    "no": 44,
    "title": "Operating Profit Margin Ratio",
    "formula": "\\[\\text{Operating Profit Margin}=\\frac{\\text{Operating Profit}}{\\text{Net Sales}}\\]",
    "notes": ""
  },
  {
    "no": 45,
    "title": "Net Profit Margin Ratio",
    "formula": "\\[\\text{Net Profit Margin}=\\frac{\\text{Net Income}}{\\text{Net Sales}}\\]",
    "notes": ""
  },
  {
    "no": 46,
    "title": "Return on Capital Ratio",
    "formula": "\\[\\text{Return on Capital}=\\frac{\\text{Net Income}+\\text{Interest Expense}}{\\text{Total Capital}}\\]",
    "notes": ""
  },
  {
    "no": 47,
    "title": "Return on Equity Ratio",
    "formula": "\\[\\text{Return on Equity (ROE)}=\\frac{\\text{Net Income}}{\\text{Total Equity}}\\]",
    "notes": ""
  },
  {
    "no": 48,
    "title": "Growth Rate",
    "formula": "\\[\\begin{aligned}g^*&=\\text{RR}\\times\\text{ROE}\\\\ \\text{Retention Ratio}&=\\frac{\\text{Net Income}-\\text{Dividend}}{\\text{Net Income}}\\\\&=1-\\frac{\\text{Dividend}}{\\text{Net Income}}\\\\&=1-\\text{Payout Ratio}\\\\ \\text{ROE}&=\\frac{\\text{Net Income}}{\\text{Total Equity}}\\end{aligned}\\]",
    "notes": ""
  },
  {
    "no": 49,
    "title": "Dividend Discount Model",
    "formula": "\\[\\begin{aligned}P_0&=\\frac{D_1}{1+r_{CE}}+\\frac{D_2}{(1+r_{CE})^2}+\\frac{D_3}{(1+r_{CE})^3}+\\cdots\\\\[4pt] P_0\\text{ (2-stage model)}&=\\frac{D_1}{1+r_{CE}}+\\frac{D_2}{(1+r_{CE})^2}+\\frac{D_3}{(1+r_{CE})^3}+\\cdots+\\frac{D_n}{(1+r_{CE})^n}+\\frac{D_{n+1}}{r_{CE}-g}\\times\\frac{1}{(1+r_{CE})^n}\\\\[4pt] P_0\\text{ (constant growth)}&=\\frac{D_1}{r_{CE}-g}\\\\[4pt] P_0\\text{ (preference stock)}&=\\frac{\\text{Dividend}}{r_{CE}}\\end{aligned}\\]",
    "notes": "Where, <strong>P<sub>0</sub></strong> = intrinsic value per share; <strong>D<sub>1</sub></strong>, <strong>D<sub>2</sub></strong> = dividends per share; <strong>r<sub>CE</sub></strong> = cost of equity."
  },
  {
    "no": 50,
    "title": "Net Asset Value",
    "formula": "\\[\\text{NAV}=\\frac{\\text{Asset Value}-\\text{Fund Liabilities}}{\\text{Outstanding Shares}}\\]",
    "notes": ""
  },
  {
    "no": 51,
    "title": "Free Cash Flow Model",
    "formula": "\\[\\begin{aligned}\\text{Value of Equity}&=\\frac{FCFE_1}{1+r_{CE}}+\\frac{FCFE_2}{(1+r_{CE})^2}+\\frac{FCFE_3}{(1+r_{CE})^3}+\\cdots\\\\[4pt] \\text{Value of Equity}_0\\text{ (2-stage model)}&=\\frac{FCFE_1}{1+r_{CE}}+\\frac{FCFE_2}{(1+r_{CE})^2}+\\frac{FCFE_3}{(1+r_{CE})^3}+\\cdots+\\frac{FCFE_n}{r_{CE}-g}\\times\\frac{1}{(1+r_{CE})^{n-1}}\\\\[4pt] \\text{Value of Equity, Constant }g&=\\frac{FCFE_1}{r_{CE}-g}\\end{aligned}\\]",
    "notes": ""
  },
  {
    "no": 52,
    "title": "Gross Rental Yield",
    "formula": "\\[\\text{Gross Rental Yield}=\\frac{\\text{Gross Annual Rental Income}}{\\text{Gross Property Transacted Price}}\\]",
    "notes": ""
  },
  {
    "no": 53,
    "title": "Cap Rate",
    "formula": "\\[\\text{Cap Rate}=\\frac{\\text{Net Operating Income}}{\\text{Property Transacted Price}}\\]",
    "notes": "Where, <strong>Net Operating Income</strong> = Rental Income − Property Level Expenses."
  },
  {
    "no": 54,
    "title": "Equity Yield",
    "formula": "\\[\\text{Equity Yield}=\\frac{\\text{Annual Cash Flow}}{\\text{Total Amount Invested}}\\]",
    "notes": "Where, <strong>Annual Cash Flow</strong> = Rental Income − All Expenses − Interest Cost − Tax + Depreciation & Amortization; <strong>Total Amount Invested</strong> = Property Transacted Price − Loan Amount + Transaction Cost."
  },
  {
    "no": 55,
    "title": "Return on Investment",
    "formula": "\\[\\text{Return on Investment}=\\frac{\\text{Total Amount Generated}-\\text{Total Amount Invested}}{\\text{Total Amount Invested}}\\]",
    "notes": "Where, <strong>Total Amount Generated</strong> = All Annual Cash Inflow + Property Valuation − Remaining Loan − Transaction Cost Upon Sale."
  },
  {
    "no": 56,
    "title": "Dividend Yield",
    "formula": "\\[\\text{Dividend Yield}=\\frac{\\text{Annual Dividend Distributed}}{\\text{REIT Price}}\\]",
    "notes": "Where, <strong>Annual Dividend Distributed</strong> = Rental Income − All Expenses − Interest − Property Level Tax; <strong>REIT Price</strong> = purchase price of REIT on IPO or when traded in stock exchange."
  },
  {
    "no": 57,
    "title": "Basis Risks",
    "formula": "\\[\\begin{aligned}\\text{Basis of a futures contract}&=\\text{Cash Price}-\\text{Futures Price}\\\\ \\text{Effective price obtained for the asset with hedging}&=S_2+F_1-F_2\\\\&=F_1+(S_2-F_2)\\\\&=F_1+b_2\\end{aligned}\\]",
    "notes": "Where, <strong>S<sub>1</sub></strong>, <strong>S<sub>2</sub></strong> = spot prices on days 1 and 2; <strong>F<sub>1</sub></strong>, <strong>F<sub>2</sub></strong> = futures prices; <strong>b<sub>1</sub></strong>, <strong>b<sub>2</sub></strong> = basis values."
  },
  {
    "no": 58,
    "title": "Intrinsic Value of a Call Option",
    "formula": "\\[\\text{Call Intrinsic Value}=\\begin{cases}S_T-X,&S_T>X\\\\0,&S_T\\le X\\end{cases}\\]",
    "notes": "Where, <strong>S<sub>T</sub></strong> = value of the underlying asset; <strong>X</strong> = exercise price."
  },
  {
    "no": 59,
    "title": "Intrinsic Value of a Put Option",
    "formula": "\\[\\text{Put Intrinsic Value}=\\begin{cases}X-S_T,&S_T<X\\\\0,&S_T\\ge X\\end{cases}\\]",
    "notes": "Where, <strong>S<sub>T</sub></strong> = value of the underlying asset; <strong>X</strong> = exercise price."
  },
  {
    "no": 60,
    "title": "Time Value of an Option",
    "formula": "\\[\\text{Time Value of Option}=\\text{Actual Option Price}-\\text{Intrinsic Value}\\]",
    "notes": ""
  },
  {
    "no": 61,
    "title": "Payoff to Call Holder",
    "formula": "\\[\\text{Payoff to call holder}=\\begin{cases}S_T-X,&S_T>X\\\\0,&S_T\\le X\\end{cases}\\]",
    "notes": "Where, <strong>S<sub>T</sub></strong> = value of the underlying asset; <strong>X</strong> = exercise price."
  },
  {
    "no": 62,
    "title": "Payoff to Call Writer",
    "formula": "\\[\\text{Payoff to call writer}=\\begin{cases}-(S_T-X),&S_T>X\\\\0,&S_T\\le X\\end{cases}\\]",
    "notes": "Where, <strong>S<sub>T</sub></strong> = value of the underlying asset; <strong>X</strong> = exercise price."
  },
  {
    "no": 63,
    "title": "Payoff to Put Holder",
    "formula": "\\[\\text{Payoff to put holder}=\\begin{cases}X-S_T,&S_T<X\\\\0,&S_T\\ge X\\end{cases}\\]",
    "notes": "Where, <strong>S<sub>T</sub></strong> = value of the underlying asset; <strong>X</strong> = exercise price."
  },
  {
    "no": 64,
    "title": "Payoff to Put Writer",
    "formula": "\\[\\text{Payoff to put writer}=\\begin{cases}-(X-S_T),&S_T<X\\\\0,&S_T\\ge X\\end{cases}\\]",
    "notes": "Where, <strong>S<sub>T</sub></strong> = value of the underlying asset; <strong>X</strong> = exercise price."
  },
  {
    "no": 65,
    "title": "Warrants",
    "formula": "\\[\\text{Gearing Ratio}=\\frac{\\text{Share Price}}{\\text{Warrant Price}\\times n}\\]",
    "notes": "Where, <strong>n</strong> = conversion ratio."
  },
  {
    "no": 66,
    "title": "Range Accrual Note",
    "formula": "\\[\\begin{aligned}\\text{Payout (reference index inside range)}&=P_1\\times\\frac{n}{N}\\\\ \\text{Payout (reference index outside range)}&=P_2\\times\\frac{N-n}{N}\\end{aligned}\\]",
    "notes": "Where, <strong>N</strong> = total observations within a period; <strong>n</strong> = observations when the index is inside range; <strong>P<sub>1</sub></strong> = payout inside range; <strong>P<sub>2</sub></strong> = payout outside range."
  },
  {
    "no": 67,
    "title": "Collateral Erosion Ratio",
    "formula": "\\[\\begin{aligned}\\text{Margin Erosion}&=\\frac{\\text{Loan Exposure}-\\text{Collateral Value}}{\\text{Total Market Value}-\\text{Collateral Value}}\\\\[4pt]&=\\frac{\\left(\\frac{\\text{Loan Exposure}}{\\text{Market Value}}\\right)-\\left(\\frac{\\text{Collateral Value}}{\\text{Market Value}}\\right)}{1-\\left(\\frac{\\text{Collateral Value}}{\\text{Market Value}}\\right)}\\end{aligned}\\]",
    "notes": ""
  }
];

var flashCards = [
  // Chapter 1 – Macroeconomics
  ["What is the Impossible Trinity?", "A country can only choose two of three: independent interest rates, managed exchange rates, and free capital movement."],
  ["How does MAS conduct monetary policy?", "MAS manages the SGD nominal effective exchange rate instead of setting domestic interest rates directly."],
  ["What are leading indicators?", "Indicators that predict future economic activity, such as building permits, stock indices, new orders, and consumer confidence."],
  ["What is herd instinct?", "Following the crowd without independent analysis, often due to fear of missing out."],
  ["What is overconfidence bias?", "Overestimating one’s own investment ability or believing one can consistently outperform the market."],

  // Chapter 2 – Portfolio Management
  ["What is the efficient frontier?", "The set of portfolios offering the highest expected return for each level of risk."],
  ["What are the 3 steps of portfolio management?", "Planning, execution, and monitoring. Planning sets objectives, execution implements strategy, and monitoring reviews performance."],
  ["TWR vs DWR?", "TWR measures manager skill by removing cash-flow effects. DWR/IRR reflects the investor’s actual experience."],
  ["What does beta measure?", "Beta measures systematic risk relative to the market."],
  ["What is performance attribution?", "It breaks portfolio return into asset allocation effect and security selection effect."],

  // Chapter 3 – Foreign Exchange
  ["How are FX rates quoted?", "Base currency / quote currency. USD/SGD means SGD required for 1 USD."],
  ["What is a forward premium?", "A forward premium occurs when the forward rate is higher than the spot rate."],
  ["What is an NDF?", "A non-deliverable forward is a cash-settled offshore forward contract for restricted currencies."],
  ["What are the 3 types of FX risk?", "Transaction risk, translation risk, and economic risk."],
  ["How do you calculate a cross rate?", "Use a common third currency. For example, EUR/JPY can be derived from EUR/USD and USD/JPY."],

  // Chapter 4 – Fixed Income
  ["Bond price vs yield?", "They move inversely. When yields rise, bond prices fall; when yields fall, bond prices rise."],
  ["What is duration?", "Duration measures bond price sensitivity to interest-rate changes."],
  ["Clean price vs dirty price?", "Dirty price equals clean price plus accrued interest."],
  ["What is a callable bond?", "A bond that gives the issuer the right to redeem the bond before maturity."],
  ["What are key bond risks?", "Interest-rate risk, credit risk, reinvestment risk, liquidity risk, call risk, and inflation risk."],

  // Chapter 5 – Equity
  ["Common shares vs preference shares?", "Common shares usually have voting rights and variable dividends. Preference shares usually have fixed dividends and priority over common shares."],
  ["What is a rights issue?", "An offer to existing shareholders to buy more shares, usually at a discount."],
  ["What is P/E ratio?", "Price-to-earnings ratio equals share price divided by earnings per share."],
  ["What is sector rotation?", "An active strategy of shifting investments across sectors based on the business cycle."],
  ["Passive vs active vs hybrid investing?", "Passive tracks an index, active aims to outperform through selection, and hybrid combines passive core with active satellite positions."],

  // Chapter 6 – Funds
  ["What is forward pricing?", "Fund NAV is determined after the order is placed, usually at the next valuation point."],
  ["Sharpe vs Treynor vs Sortino ratio?", "Sharpe uses total risk, Treynor uses systematic risk, and Sortino uses downside risk."],
  ["What are inverse ETFs?", "ETFs designed to deliver the opposite daily performance of an index, mainly for short-term trading."],
  ["Open-end vs closed-end fund?", "Open-end funds redeem at NAV; closed-end funds trade on exchange and may trade at premium or discount."],
  ["What fees are deducted before NAV?", "Management fees and custody fees are deducted from fund assets before NAV is calculated."],

  // Chapter 7 – Alternatives
  ["What is the J-curve?", "Private equity return pattern with early negative returns followed by later gains."],
  ["What is a REIT?", "A trust that holds income-producing real estate assets."],
  ["What is a hedge fund fee structure?", "Commonly 2 and 20: 2% management fee and 20% performance fee."],
  ["What is a SPAC?", "A listed blank-cheque company created to acquire a private business."],
  ["What are key risks of passion investments?", "Liquidity risk, damage risk, and subjective valuation risk."],

  // Chapter 8 – Derivatives
  ["Forwards vs futures?", "Forwards are OTC and customised; futures are exchange-traded and standardised."],
  ["What is an interest-rate swap?", "An exchange of fixed and floating interest payments."],
  ["Call vs put option?", "A call gives the right to buy; a put gives the right to sell."],
  ["What is a CDS?", "A credit default swap provides protection against a defined credit event."],
  ["What are option premium components?", "Option premium equals intrinsic value plus time value."],

  // Chapter 9 – Structured Products
  ["What is a DCI?", "A dual currency investment is a deposit with enhanced yield but FX conversion risk."],
  ["What is an ELN?", "An equity-linked note is linked to equity performance and usually contains embedded option risk."],
  ["What is an accumulator?", "A structured product that accumulates shares and may double exposure if the price falls below the strike."],
  ["What are the 4 categories of structured products?", "Capital-protected with participation, capital-protected with yield enhancement, enhanced yield with conditional principal, and leveraged conditional principal products."],
  ["Worst-of basket ELN: effect of lower correlation?", "Lower correlation increases the chance that one stock performs badly, increasing investor risk and usually increasing yield offered."],

  // Chapter 10 – Credit & Leverage
  ["What is loanable value?", "The percentage of collateral value the bank is willing to lend against."],
  ["What are margin levels?", "Initial margin opens a position, maintenance margin keeps it open, and close-out margin triggers forced liquidation."],
  ["Why do HNWIs borrow?", "For liquidity, leverage, hedging, broader investment opportunities, and yield enhancement."],
  ["What is collateral erosion?", "A fall in collateral value that reduces borrowing capacity and may trigger margin calls."],
  ["How does leverage affect returns?", "Leverage amplifies both gains and losses."]
];
  console.log("Flashcards loaded:", flashCards.length);

  var appendixQuizData = [
  {
    "num": 1,
    "ch": "Chapter 1",
    "q": "What is the primary objective of monetary policy?",
    "opts": [
      "To maximize government tax revenues",
      "To maintain price stability to ensure sustainable growth",
      "To increase the money supply constantly",
      "To manage the country's fiscal budget deficit"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The fundamental goal of a central bank’s monetary policy is to maintain price stability (manage inflation) to foster sustainable economic growth.",
    "scenario": ""
  },
  {
    "num": 2,
    "ch": "Chapter 1",
    "q": "According to the \"Impossible Trinity\", a country cannot simultaneously choose which three policy options?",
    "opts": [
      "Set interest rates, manage exchange rates, and allow free capital mobility",
      "Set interest rates, lower taxes, and print money",
      "Manage exchange rates, lower inflation, and reduce unemployment",
      "Allow free capital mobility, increase fiscal spending, and issue bonds"
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> The \"Impossible Trinity\" economic concept dictates that a country can only achieve two of the following three: a fixed exchange rate, free capital movement, and an independent monetary policy.",
    "scenario": ""
  },
  {
    "num": 3,
    "ch": "Chapter 1",
    "q": "Which primary monetary policy tool does the Monetary Authority of Singapore (MAS) utilize?",
    "opts": [
      "Setting the domestic overnight interest rate",
      "Managing the money supply directly",
      "Managing the Singapore Dollar (SGD) nominal effective exchange rate (S$NEER)",
      "Imposing capital controls"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Because Singapore is a small, open economy heavily dependent on trade, MAS uses the exchange rate (S$NEER) rather than domestic interest rates to manage imported inflation and economic growth.",
    "scenario": ""
  },
  {
    "num": 4,
    "ch": "Chapter 1",
    "q": "If the US Federal Reserve believes the economy is overheating and inflation is rising, what action is it most likely to take?",
    "opts": [
      "Lower interest rates",
      "Increase government spending",
      "Raise interest rates to tighten policy",
      "Buy government bonds"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Raising interest rates makes borrowing more expensive, which slows down consumer spending and corporate investment, thereby cooling off inflation.",
    "scenario": ""
  },
  {
    "num": 5,
    "ch": "Chapter 1",
    "q": "Which of the following is an example of a leading economic indicator?",
    "opts": [
      "Gross Domestic Product (GDP) growth",
      "Inflation rate",
      "Unemployment rate",
      "Purchasing Managers' Index (PMI)"
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> The Purchasing Managers' Index (PMI) is a leading indicator because the purchasing decisions of corporate managers anticipate future manufacturing output and overall economic activity.",
    "scenario": ""
  },
  {
    "num": 6,
    "ch": "Chapter 1",
    "q": "What type of economic indicators should investors focus on to get an affirmative confirmation that the economy is on a firm footing?",
    "opts": [
      "Leading indicators",
      "Coincident indicators",
      "Lagging indicators",
      "Predictive indicators"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Lagging indicators (like unemployment or corporate profits) change after the economy has already established a trend, providing confirmation of that trend.",
    "scenario": ""
  },
  {
    "num": 7,
    "ch": "Chapter 1",
    "q": "How are interest rates in Singapore largely determined?",
    "opts": [
      "They are set directly by the MAS.",
      "They are determined by the fiscal budget surplus.",
      "They are determined by foreign interest rates and market expectations of the SGD's strength.",
      "They are pegged entirely to the inflation rate."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Because Singapore maintains an open capital account and manages its exchange rate, it is a \"price-taker\" for interest rates, which are largely dictated by global (US) rates and expected currency movements.",
    "scenario": ""
  },
  {
    "num": 8,
    "ch": "Chapter 1",
    "q": "When the market expects a country's currency to strengthen, how does this typically affect its domestic interest rates?",
    "opts": [
      "Domestic interest rates tend to fall.",
      "Domestic interest rates tend to rise.",
      "Domestic interest rates remain completely unaffected.",
      "Domestic interest rates equal the inflation rate."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> If investors expect the domestic currency to strengthen, they are compensated by the currency gain, allowing domestic interest rates to be priced lower than foreign rates.",
    "scenario": ""
  },
  {
    "num": 9,
    "ch": "Chapter 1",
    "q": "The three primary factors influencing asset values and market movements are fundamental factors, market-driven factors, and _________.",
    "opts": [
      "Technical factors",
      "Political factors",
      "Investment behaviour",
      "Quantitative factors"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Market movements are broadly driven by three pillars: fundamental factors (economic/corporate health), market-driven factors (liquidity/sentiment), and investment behaviour (psychological biases).",
    "scenario": ""
  },
  {
    "num": 10,
    "ch": "Chapter 1",
    "q": "Which behavioral bias is characterized by investors valuing perceived gains and losses differently, often preferring less uncertainty for gains and holding onto losing investments hoping they rebound?",
    "opts": [
      "Herd instinct",
      "Loss aversion",
      "Cognitive bias",
      "Overconfidence bias"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Loss aversion describes the psychological bias where the pain of losing money is felt roughly twice as intensely as the joy of making the same amount, causing investors to hold losing positions too long.",
    "scenario": ""
  },
  {
    "num": 11,
    "ch": "Chapter 1",
    "q": "An investor buys a stock that dropped from $100 to $50 purely because $50 seems \"cheap\" compared to the past high, disregarding its current fundamental value. This is an example of:",
    "opts": [
      "Representativeness bias",
      "Anchoring bias",
      "Availability bias",
      "Herd instinct"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Anchoring occurs when an investor fixates on a specific, often irrelevant number (like a 52-week high) to evaluate an asset's current worth, ignoring changing fundamentals.",
    "scenario": ""
  },
  {
    "num": 12,
    "ch": "Chapter 1",
    "q": "Which of the following best describes \"overconfidence bias\" in investing?",
    "opts": [
      "Following the crowd without independent analysis.",
      "Overestimating one's investment abilities, leading to overtrading and concentrated portfolios.",
      "Confusing the similarity of objects with the probability of an outcome.",
      "Basing judgments on the most recently available news."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Overconfidence bias causes investors to overestimate their analytical skills and knowledge, often resulting in under-diversification and excessive trading.",
    "scenario": ""
  },
  {
    "num": 13,
    "ch": "Chapter 1",
    "q": "Quantitative analysis is heavily utilized in which of the following trading strategies?",
    "opts": [
      "Value investing",
      "Macroeconomic trend following",
      "High Frequency Trading (HFT)",
      "Buy-and-hold investing"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> High Frequency Trading (HFT) relies on algorithmic, mathematical models (quantitative analysis) to exploit minute price discrepancies at split-second speeds.",
    "scenario": ""
  },
  {
    "num": 14,
    "ch": "Chapter 1",
    "q": "In technical analysis, a price level where the volume of actual or potential buying activity is sufficient to halt a further price decline is known as:",
    "opts": [
      "Resistance level",
      "Support level",
      "Moving average",
      "Breakout level"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A support level is a price point on a chart where downward price movement is stopped by a heavy concentration of buying demand.",
    "scenario": ""
  },
  {
    "num": 15,
    "ch": "Chapter 1",
    "q": "\"Dark pools\" refer to:",
    "opts": [
      "Illiquid investments in private real estate.",
      "Private financial forums or networks for trading securities that maintain confidentiality.",
      "Off-balance sheet financing by large corporations.",
      "Syndicated loan markets for distressed debt."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Dark pools are private, off-exchange trading networks used by institutional investors to execute large block trades without immediately alerting the public market.",
    "scenario": ""
  },
  {
    "num": 16,
    "ch": "Chapter 1",
    "q": "What does a flattening yield curve typically indicate to the market?",
    "opts": [
      "A booming, rapidly expanding economy.",
      "It is considered an early predictor of an upcoming recession.",
      "Extreme deflationary pressures.",
      "Rapidly expanding corporate credit demand."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A flattening or inverted yield curve shows short-term rates rising near or above long-term rates, signaling tight monetary policy and often preceding an economic recession.",
    "scenario": ""
  },
  {
    "num": 17,
    "ch": "Chapter 1",
    "q": "Which of the following is an example of an expansionary fiscal policy?",
    "opts": [
      "Increasing corporate taxes",
      "Decreasing government spending",
      "Increasing government spending on infrastructure",
      "Raising the central bank's target interest rate"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Expansionary fiscal policy involves government intervention to stimulate the economy, primarily through increasing public spending or reducing taxes.",
    "scenario": ""
  },
  {
    "num": 18,
    "ch": "Chapter 1",
    "q": "If there is a massive issuance of initial public offerings (IPOs) in the stock market, what is the most likely short-term effect on existing similar stocks?",
    "opts": [
      "Their prices will increase significantly.",
      "They might experience a drain of funds as investors sell them to participate in the IPOs.",
      "Their dividend yields will automatically increase.",
      "The overall liquidity in the secondary market will permanently double."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A massive wave of IPOs increases the supply of available stock, absorbing market liquidity and potentially causing investors to sell existing holdings to fund the new purchases.",
    "scenario": ""
  },
  {
    "num": 19,
    "ch": "Chapter 1",
    "q": "Which of the following best describes the \"Triple Witching Hour\" in US markets?",
    "opts": [
      "The first hour of trading on the first Monday of the year.",
      "The expiration of stock market index futures, stock market index options, and stock options simultaneously.",
      "The specific time when the Federal Reserve announces interest rate decisions.",
      "The moment when inflation, unemployment, and GDP data are released."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> \"Triple Witching\" refers to the simultaneous expiration of three types of derivatives (stock index futures, stock index options, and stock options), which traditionally causes a spike in trading volume and volatility.",
    "scenario": ""
  },
  {
    "num": 20,
    "ch": "Chapter 1",
    "q": "Which of the following statements about technical analysis is FALSE?",
    "opts": [
      "It assumes market value is determined by supply and demand.",
      "It relies on the belief that price movements reflect collective investment behavior.",
      "It uses charts and mathematical indicators like moving averages.",
      "It aims to calculate the fundamental, intrinsic value of an asset using financial statements."
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Technical analysis focuses strictly on price trends, chart patterns, and trading volume. Intrinsic valuation using financial statements is the domain of fundamental analysis.",
    "scenario": ""
  },
  {
    "num": 21,
    "ch": "Chapter 2",
    "q": "What are the three iterative steps in the portfolio management process?",
    "opts": [
      "Execution, Monitoring, Rebalancing",
      "Planning, Execution, Monitoring",
      "Planning, Trading, Auditing",
      "Asset Allocation, Security Selection, Performance Attribution"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The standardized portfolio management process consists of three main phases: Planning (creating the Investment Policy Statement), Execution (constructing the portfolio), and Monitoring (reviewing and rebalancing).",
    "scenario": ""
  },
  {
    "num": 22,
    "ch": "Chapter 2",
    "q": "John buys 5,000 shares of Company XYZ at $20.00 per share. Over the next year, he receives a total dividend of $1.00 per share. He then sells all 5,000 shares at $25.00 per share. What is John's total return on this investment?",
    "opts": [
      "25.00%",
      "30.00%",
      "35.00%",
      "40.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q22</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 30.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Purchase Price (V_p)</div><div class=\"calc-line\">= 20.00 × 5,000</div><div class=\"calc-line\">= 100,000 Sale Price (V_s)</div><div class=\"calc-line\">= 25.00 × 5,000</div><div class=\"calc-line\">= 125,000 Income (I)</div><div class=\"calc-line\">= 1.00 × 5,000</div><div class=\"calc-line\">= 5,000</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Total Return</div><div class=\"calc-line\">= (V_s - V_p + I) ÷ V_p</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Total Return</div><div class=\"calc-line\">= (125,000 - 100,000 + 5,000) ÷ 100,000</div><div class=\"calc-line\">= 30,000 ÷ 100,000</div><div class=\"calc-line\">= 30.00%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Total return accounts for both capital appreciation and income generated over the initial investment base.</div></div>",
    "scenario": ""
  },
  {
    "num": 23,
    "ch": "Chapter 2",
    "q": "An investor purchases a stock at $50.00 and sells it for $60.00 exactly two years later. No dividends were paid. What is the annualised return of this investment?",
    "opts": [
      "9.54%",
      "10.00%",
      "11.80%",
      "20.00%"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q23</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 9.54%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Simple Return (r)</div><div class=\"calc-line\">= (60 - 50) ÷ 50</div><div class=\"calc-line\">= 20.00% (or 0.20) Number of years (n)</div><div class=\"calc-line\">= 2</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Annualised Return</div><div class=\"calc-line\">= (1 + r)^{(1 ÷ n) - 1 Annualised Return</div><div class=\"calc-line\">= (1 + 0.20)^{(1 ÷ 2) - 1 Annualised Return</div><div class=\"calc-line\">= (1.20)^{0.5 - 1</div><div class=\"calc-line\">= 1.0954 - 1</div><div class=\"calc-line\">= 9.54%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Annualised return calculates the equivalent, compounded yearly rate required to achieve the total multi-year return, utilizing the geometric mean formula.</div></div>",
    "scenario": ""
  },
  {
    "num": 24,
    "ch": "Chapter 2",
    "q": "A portfolio has the following expected scenarios over the next year: 60% probability of a bullish market with a +15% return, and a 40% probability of a bearish market with a -5% return. What is the portfolio's expected return?",
    "opts": [
      "5.00%",
      "7.00%",
      "9.00%",
      "10.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q24</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 7.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Expected Return (E(R)) = ∑ (Probability of Return) × (Possible Return) E(R)</div><div class=\"calc-line\">= (0.60 × 0.15) + (0.40 × -0.05) E(R)</div><div class=\"calc-line\">= 0.09 - 0.02</div><div class=\"calc-line\">= 0.07</div><div class=\"calc-line\">= 7.00%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The expected return of a portfolio is calculated by multiplying each potential outcome by its respective probability and summing the results.</div></div>",
    "scenario": ""
  },
  {
    "num": 25,
    "ch": "Chapter 2",
    "q": "What is the real rate of return if an investment yields a nominal annualised return of 8% while the inflation rate is 3%?",
    "opts": [
      "4.85%",
      "5.00%",
      "11.00%",
      "11.24%"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q25</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 4.85%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Real Rate of Return = [(1 + Nominal Return) ÷ (1 + Inflation Rate)] - 1 Real Rate of Return = [(1 + 0.08) ÷ (1 + 0.03)] - 1 Real Rate of Return = [1.08 ÷ 1.03] - 1 Real Rate of Return</div><div class=\"calc-line\">= 1.04854 - 1</div><div class=\"calc-line\">= 0.0485</div><div class=\"calc-line\">= 4.85%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The real rate of return strips out the eroding effect of inflation from the nominal return, revealing the true increase in purchasing power.</div></div>",
    "scenario": ""
  },
  {
    "num": 26,
    "ch": "Chapter 2",
    "q": "If you invest $1,000 for 5 years at an interest rate of 6% per annum compounded quarterly, what will be the future value of the investment?",
    "opts": [
      "$1,300.00",
      "$1,338.23",
      "$1,346.86",
      "$1,350.50"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q26</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. $1,346.86</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Principal (PV)</div><div class=\"calc-line\">= 1,000 Annual Rate (k)</div><div class=\"calc-line\">= 6% (or 0.06) Compounding periods per year (m)</div><div class=\"calc-line\">= 4 (quarterly) Total periods (n × m)</div><div class=\"calc-line\">= 5 × 4</div><div class=\"calc-line\">= 20</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">FV</div><div class=\"calc-line\">= PV × (1 + k ÷ m)^{(m × n) FV</div><div class=\"calc-line\">= 1,000 × (1 + 0.06 ÷ 4)^{20 FV</div><div class=\"calc-line\">= 1,000 × (1.015)^{20</div><div class=\"calc-line\">= 1,000 × 1.34686</div><div class=\"calc-line\">= 1,346.86.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Future value with compounding accounts for interest being earned on previously accumulated interest over the multiple compounding periods.</div></div>",
    "scenario": ""
  },
  {
    "num": 27,
    "ch": "Chapter 2",
    "q": "An investment's four quarterly performances for the year were: +5%, -2%, +4%, and +3%. What is the total return for the year?",
    "opts": [
      "9.87%",
      "10.00%",
      "10.22%",
      "10.50%"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q27</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 10.22%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Geometric Mean Return = [(1 + r_1) × (1 + r_2) × (1 + r_3) × (1 + r_4)] - 1</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Total Return = [(1 + 0.05) × (1 - 0.02) × (1 + 0.04) × (1 + 0.03)] - 1</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Total Return = [1.05 × 0.98 × 1.04 × 1.03] - 1</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Total Return</div><div class=\"calc-line\">= 1.1022 - 1</div><div class=\"calc-line\">= 0.1022</div><div class=\"calc-line\">= 10.22%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> To accurately measure performance over multiple sub-periods, returns must be geometrically linked (compounded) rather than simply added together.</div></div>",
    "scenario": ""
  },
  {
    "num": 28,
    "ch": "Chapter 2",
    "q": "An investor placed $1 million in a 3-month (90 days) USD deposit at 2.00% p.a. Assuming a 360-day base year for USD, what is the interest earned for this period?",
    "opts": [
      "$4,931.51",
      "$5,000.00",
      "$10,000.00",
      "$20,000.00"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q28</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $5,000.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= (Principal × Interest Rate) × (Interest Period ÷ Base Year)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= (1,000,000 × 0.02) × (90 ÷ 360)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= 20,000 × 0.25</div><div class=\"calc-line\">= 5,000.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Simple money market interest is calculated pro-rata. For USD, the market convention dictates using a 360-day base year for interest calculations.</div></div>",
    "scenario": ""
  },
  {
    "num": 29,
    "ch": "Chapter 2",
    "q": "To evaluate the performance of an investment manager independent of the size and timing of a client's cash withdrawals or injections, which metric is most appropriate?",
    "opts": [
      "Dollar-Weighted Rate of Return (DWR)",
      "Internal Rate of Return (IRR)",
      "Time-Weighted Rate of Return (TWR)",
      "Simple Price Return"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Time-Weighted Return (TWR) mathematically isolates the portfolio's performance from the timing and size of client-initiated deposits and withdrawals.",
    "scenario": ""
  },
  {
    "num": 30,
    "ch": "Chapter 2",
    "q": "A Singaporean investor's reference currency is SGD. They invest in a US equity fund priced in USD. Over the year, the fund gained 10% in USD terms. However, the USD depreciated by 5% against the SGD. What is the investor's currency-adjusted return in SGD terms?",
    "opts": [
      "4.50%",
      "5.00%",
      "15.00%",
      "15.50%"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q30</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 4.50%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Portfolio Return (r)</div><div class=\"calc-line\">= 10% (0.10) FX Return (FX) = -5% (-0.05) (since USD depreciated against SGD)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Currency-adjusted Return = [(1 + r) × (1 + FX)] - 1 Currency-adjusted Return = [(1 + 0.10) × (1 - 0.05)] - 1 Currency-adjusted Return = [1.10 × 0.95] - 1</div><div class=\"calc-line\">= 1.045 - 1</div><div class=\"calc-line\">= 0.045</div><div class=\"calc-line\">= 4.50%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Currency-adjusted return factors in both the performance of the underlying asset and the impact of the foreign currency's exchange rate movement against the investor's home currency.</div></div>",
    "scenario": ""
  },
  {
    "num": 31,
    "ch": "Chapter 2",
    "q": "A portfolio manager creates a portfolio comprising two assets: Asset A and Asset B. To achieve the greatest reduction in portfolio risk through diversification, the correlation coefficient between Asset A and Asset B should ideally be:",
    "opts": [
      "+1.0",
      "+0.5",
      "0.0",
      "-1.0"
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> A perfect negative correlation (-1.0) means two assets move in exactly opposite directions, providing the maximum possible offset for risk (diversification).",
    "scenario": ""
  },
  {
    "num": 32,
    "ch": "Chapter 2",
    "q": "Consider two stocks, Stock X and Stock Y. Both have an expected return of 10% and a standard deviation of 15%. If a portfolio is formed with 50% in Stock X and 50% in Stock Y, and the correlation between the two stocks is +1.0, what is the standard deviation of the portfolio?",
    "opts": [
      "0.00%",
      "7.50%",
      "10.00%",
      "15.00%"
    ],
    "ans": 3,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q32</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> d. 15.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Since the correlation is perfectly positive (+1.0), there is no diversification benefit. The portfolio standard deviation is simply the weighted average of the individual standard deviations. Portfolio Risk</div><div class=\"calc-line\">= (0.5 × 15%) + (0.5 × 15%)</div><div class=\"calc-line\">= 15.00%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> When correlation is perfectly positive (+1.0), assets move in lockstep. Therefore, there is zero diversification benefit, and portfolio risk is just the weighted average of the individual risks.</div></div>",
    "scenario": ""
  },
  {
    "num": 33,
    "ch": "Chapter 2",
    "q": "Which of the following risks CANNOT be eliminated by diversifying a stock portfolio?",
    "opts": [
      "Unsystematic risk",
      "Idiosyncratic risk",
      "Systematic risk",
      "Company-specific risk"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Systematic (or market) risk stems from macroeconomic factors affecting all assets (e.g., interest rate changes, global events) and cannot be diversified away.",
    "scenario": ""
  },
  {
    "num": 34,
    "ch": "Chapter 2",
    "q": "What does the \"Efficient Frontier\" in portfolio theory represent?",
    "opts": [
      "The combination of assets that yield the lowest possible return for a specific risk.",
      "The boundary showing all possible asset combinations that generate the highest return for a given level of risk.",
      "A portfolio consisting entirely of 100% government bonds.",
      "A curve demonstrating the loss aversion of standard investors."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The Efficient Frontier is a modern portfolio theory concept plotting the boundary of optimal portfolios that offer the maximum expected return for every given level of risk.",
    "scenario": ""
  },
  {
    "num": 35,
    "ch": "Chapter 2",
    "q": "What is Tactical Asset Allocation (TAA)?",
    "opts": [
      "The baseline percentage of assets allocated to match the client's long-term objectives.",
      "A passive strategy that strictly adheres to the original portfolio weights regardless of market conditions.",
      "Making short-term variations in asset class weights to take advantage of specific market conditions.",
      "Constructing an Investment Policy Statement."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Tactical Asset Allocation (TAA) is an active management strategy that temporarily shifts portfolio weights away from the long-term strategic baseline to exploit current market pricing anomalies.",
    "scenario": ""
  },
  {
    "num": 36,
    "ch": "Chapter 2",
    "q": "Given a discount rate of 5%, what is the Present Value (PV) of $5,000 to be received 3 years from today?",
    "opts": [
      "$4,250.00",
      "$4,319.19",
      "$4,761.90",
      "$5,788.13"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q36</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $4,319.19</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Future Value (FV_n)</div><div class=\"calc-line\">= 5,000 Discount Rate (k)</div><div class=\"calc-line\">= 5% (0.05) Years (n)</div><div class=\"calc-line\">= 3</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">PV</div><div class=\"calc-line\">= FV_n ÷ (1 + k)^n PV</div><div class=\"calc-line\">= 5,000 ÷ (1 + 0.05)^3 PV</div><div class=\"calc-line\">= 5,000 ÷ 1.157625</div><div class=\"calc-line\">= 4,319.19.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Present Value calculates what a future sum of money is worth today by applying a discount rate to account for the time value of money.</div></div>",
    "scenario": ""
  },
  {
    "num": 37,
    "ch": "Chapter 2",
    "q": "What distinguishes \"Willingness\" to take risk from the \"Ability\" to take risk in a client's Investment Policy Statement?",
    "opts": [
      "Willingness is determined by wealth; Ability is determined by attitude.",
      "Willingness is subjective and psychological; Ability is determined by financial capacity and time horizon.",
      "Both mean the exact same thing in portfolio theory.",
      "Willingness determines tactical allocation; Ability determines strategic allocation."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> \"Willingness\" is a subjective, psychological measure of an investor's comfort with risk, whereas \"Ability\" is an objective measure of their financial capacity to endure losses.",
    "scenario": ""
  },
  {
    "num": 38,
    "ch": "Chapter 2",
    "q": "Which statement best defines the \"Internal Rate of Return\" (IRR)?",
    "opts": [
      "It is the simple average of returns over multiple periods.",
      "It is the discount rate which equates all cash outflows against all cash inflows, evaluating them at the same point in time.",
      "It measures returns independent of the injection or withdrawal of cash.",
      "It is the risk-free rate plus the equity risk premium."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The Internal Rate of Return (IRR) is the exact discount rate that makes the present value of all future cash flows equal to the initial investment (Net Present Value = 0).",
    "scenario": ""
  },
  {
    "num": 39,
    "ch": "Chapter 2",
    "q": "Suppose an investment portfolio has a starting value of $500,000 and an ending value of $540,000. During the year, the portfolio paid out $20,000 in dividends to the investor. What is the Portfolio Yield? (Assuming base year of 365 days and holding period of 365 days)",
    "opts": [
      "3.70%",
      "4.00%",
      "8.00%",
      "12.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q39</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 4.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Cashflow from portfolio (CF)</div><div class=\"calc-line\">= 20,000 Beginning value (V_B)</div><div class=\"calc-line\">= 500,000</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Portfolio Yield</div><div class=\"calc-line\">= (CF ÷ V_B) Portfolio Yield</div><div class=\"calc-line\">= 20,000 ÷ 500,000</div><div class=\"calc-line\">= 0.04</div><div class=\"calc-line\">= 4.00% (Note: Total Portfolio Return would be 12%, but Portfolio Yield solely looks at the cash distributions).</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Portfolio Yield specifically measures the income (cash flow) generated by the investments relative to the starting capital, ignoring unrealized capital gains or losses.</div></div>",
    "scenario": ""
  },
  {
    "num": 40,
    "ch": "Chapter 2",
    "q": "In times of severe financial crisis (such as the 2008 Global Financial Crisis), what typically happens to the correlation between different \"risk assets\" (like global equities, high-yield bonds, and real estate)?",
    "opts": [
      "Their correlation falls to zero.",
      "Their correlation becomes highly negative.",
      "Their correlation gravitates towards +1 as a contagion effect spreads across asset classes.",
      "They remain perfectly uncorrelated."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> During severe market panics, investors indiscriminately sell \"risk assets\" across the board to raise cash, causing historical diversification to fail as correlations spike toward +1.0.",
    "scenario": ""
  },
  {
    "num": 41,
    "ch": "Chapter 3",
    "q": "Which of the following statements describes the relationship between bond prices and interest rates?",
    "opts": [
      "They move in the same direction.",
      "They are inversely related.",
      "They are independent of each other.",
      "Bond prices are strictly determined by inflation, not interest rates."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> It is a fundamental rule of fixed income that as market interest rates rise, the price of existing bonds falls, and vice versa.",
    "scenario": ""
  },
  {
    "num": 42,
    "ch": "Chapter 3",
    "q": "A bond with a par value of $1,000 pays an annual coupon of 5%. If the current market price of the bond is $950, what is its Current Yield?",
    "opts": [
      "4.75%",
      "5.00%",
      "5.26%",
      "10.52%"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 3 Q42</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 5.26%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Annual Coupon</div><div class=\"calc-line\">= 1,000 × 0.05</div><div class=\"calc-line\">= 50</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Current Market Price</div><div class=\"calc-line\">= 950</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Current Yield</div><div class=\"calc-line\">= Annual Coupon ÷ Current Market Price</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Current Yield</div><div class=\"calc-line\">= 50 ÷ 950</div><div class=\"calc-line\">= 0.05263</div><div class=\"calc-line\">= 5.26%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Current Yield measures the annual income relative to the current market price, ignoring capital gains/losses.</div></div>",
    "scenario": ""
  },
  {
    "num": 43,
    "ch": "Chapter 3",
    "q": "What does \"Yield to Maturity\" (YTM) represent?",
    "opts": [
      "The guaranteed return assuming the issuer defaults.",
      "The total anticipated return on a bond if held until it matures, assuming all coupons are reinvested at the same rate.",
      "The yield of the bond in the first year of issuance.",
      "The difference between the bond's par value and its purchase price."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> YTM is the internal rate of return (IRR) of a bond, capturing interest income, capital gains/losses, and the compounding effect of reinvested coupons.",
    "scenario": ""
  },
  {
    "num": 44,
    "ch": "Chapter 3",
    "q": "A zero-coupon bond is issued at a discount and matures at par. Which of the following risks is entirely ELIMINATED for a zero-coupon bond held to maturity?",
    "opts": [
      "Default risk",
      "Inflation risk",
      "Reinvestment risk",
      "Interest rate risk"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Because a zero-coupon bond pays no periodic interest, there are no cash flows to reinvest during the bond's life, thereby eliminating reinvestment risk.",
    "scenario": ""
  },
  {
    "num": 45,
    "ch": "Chapter 3",
    "q": "What is \"Modified Duration\" used to measure?",
    "opts": [
      "The exact number of years until a bond matures.",
      "The approximate percentage change in a bond's price for a 1% change in yield.",
      "The likelihood of a corporate bond defaulting.",
      "The rate of inflation over the bond's life."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Modified duration is a price-sensitivity risk metric. It shows how much a bond's price will fluctuate when interest rates change.",
    "scenario": ""
  },
  {
    "num": 46,
    "ch": "Chapter 3",
    "q": "A bond has a Modified Duration of 6.0 years. If market interest rates increase by 50 basis points (0.50%), what is the approximate expected change in the bond's price?",
    "opts": [
      "+3.00%",
      "-3.00%",
      "-6.00%",
      "+12.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 3 Q46</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. -3.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Approximate Price Change = -Modified Duration × Change in Yield Price Change = -6.0 × (+0.50%) Price Change = -3.00%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Bond prices move inversely to interest rates.</div></div>",
    "scenario": ""
  },
  {
    "num": 47,
    "ch": "Chapter 3",
    "q": "Which feature gives the issuer the right to redeem the bond before its stated maturity date?",
    "opts": [
      "Put provision",
      "Convertibility",
      "Call provision",
      "Subordination clause"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A callable bond benefits the issuer, allowing them to \"call\" (buy back) the debt early, usually to refinance at a lower interest rate when market rates fall.",
    "scenario": ""
  },
  {
    "num": 48,
    "ch": "Chapter 3",
    "q": "Why do callable bonds typically offer a higher yield than otherwise identical non-callable bonds?",
    "opts": [
      "Because they have lower credit ratings.",
      "To compensate the investor for reinvestment risk if the bond is called early.",
      "Because callable bonds are tax-exempt.",
      "To compensate the issuer for higher underwriting fees."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Investors demand a higher yield (risk premium) because the issuer is likely to call the bond when rates drop, forcing the investor to reinvest their capital at lower prevailing rates.",
    "scenario": ""
  },
  {
    "num": 49,
    "ch": "Chapter 3",
    "q": "What is a bond's \"Convexity\"?",
    "opts": [
      "A measure of the curvature in the relationship between bond prices and bond yields.",
      "The probability that the bond will be upgraded to investment grade.",
      "The physical shape of the bond certificate.",
      "The yield spread between a corporate bond and a government bond."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> While duration assumes a linear relationship between price and yield, convexity accounts for the fact that the actual relationship is curved. Positive convexity is beneficial to investors.",
    "scenario": ""
  },
  {
    "num": 50,
    "ch": "Chapter 3",
    "q": "An investor buys a corporate bond with a clean price of $102.00. The accrued interest since the last coupon payment is $1.50. What is the \"Dirty Price\" (invoice price) the investor must pay?",
    "opts": [
      "$100.00",
      "$100.50",
      "$102.00",
      "$103.50"
    ],
    "ans": 3,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 3 Q50</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> d. $103.50</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Dirty Price</div><div class=\"calc-line\">= Clean Price + Accrued Interest</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Dirty Price</div><div class=\"calc-line\">= 102.00 + 1.50</div><div class=\"calc-line\">= 103.50.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The &quot;dirty price&quot; is the total actual cash amount paid by the buyer to the seller, including accrued interest.</div></div>",
    "scenario": ""
  },
  {
    "num": 51,
    "ch": "Chapter 3",
    "q": "What typically happens to the credit spread of a corporate bond during a severe economic recession?",
    "opts": [
      "It narrows significantly.",
      "It widens as investors demand a higher risk premium.",
      "It remains unchanged.",
      "It turns negative."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> During an economic downturn, the perceived risk of corporate default increases. This causes investors to demand a higher yield (risk premium) relative to risk-free government bonds, which widens the credit spread.",
    "scenario": ""
  },
  {
    "num": 52,
    "ch": "Chapter 3",
    "q": "Which of the following credit ratings represents the lowest tier of \"Investment Grade\" bonds according to Standard & Poor's (S&P) and Fitch?",
    "opts": [
      "BB+",
      "BBB-",
      "Baa3",
      "CCC"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> For S&P and Fitch, BBB- is the lowest investment-grade rating. Ratings of BB+ and below are considered non-investment grade, \"High Yield,\" or \"Junk\" bonds. (Note: Baa3 is the Moody's equivalent for the lowest investment grade).",
    "scenario": ""
  },
  {
    "num": 53,
    "ch": "Chapter 3",
    "q": "What is the Macaulay Duration of a 5-year zero-coupon bond?",
    "opts": [
      "Less than 5 years.",
      "Exactly 5 years.",
      "More than 5 years.",
      "It depends on the yield to maturity."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Macaulay Duration measures the weighted average time an investor must wait to receive the bond's cash flows. Because a zero-coupon bond pays no periodic interest, its only cash flow occurs at maturity. Therefore, its duration exactly equals its time to maturity.",
    "scenario": ""
  },
  {
    "num": 54,
    "ch": "Chapter 3",
    "q": "If the yield curve undergoes a \"parallel shift\" upwards by 100 basis points, what does this mean?",
    "opts": [
      "Short-term rates rise by 100 bps, while long-term rates fall by 100 bps.",
      "All interest rates across all maturities increase by exactly 100 basis points.",
      "Only the 10-year benchmark bond yield increases by 100 basis points.",
      "The yield curve becomes perfectly flat at 1.00%."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A parallel shift means that yields for all maturities (short-term, medium-term, and long-term) change by the exact same amount in the exact same direction.",
    "scenario": ""
  },
  {
    "num": 55,
    "ch": "Chapter 3",
    "q": "An investor holds a 10-year bond with a face value of $1,000 and an annual coupon rate of 6%. The current market yield (discount rate) for similar risk bonds is 8%. Without calculating the exact price, what can be definitively said about the bond's trading price?",
    "opts": [
      "It is trading at a premium to par.",
      "It is trading at a discount to par.",
      "It is trading exactly at par.",
      "It is trading at a negative yield."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> When a bond's coupon rate (6%) is lower than the prevailing market yield (8%), the bond is less attractive than new issues. Therefore, its price must drop and trade at a discount to its par value to offer new investors a competitive total return.",
    "scenario": ""
  },
  {
    "num": 56,
    "ch": "Chapter 3",
    "q": "In a standard repurchase agreement (Repo), what role does the collateral typically play?",
    "opts": [
      "It is sold by the borrower to the lender with a formal agreement to buy it back at a slightly higher price on a specified date.",
      "It is held by a third-party escrow and never changes hands.",
      "It acts as an unsecured promise to pay with no actual asset transfer.",
      "It is permanently sold by the lender to the central bank."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> A repo is a form of short-term collateralized borrowing. The dealer (borrower) sells safe securities (like government bonds) to investors (lenders) for cash and legally commits to buying them back the next day (or shortly after) at a higher price. The price difference acts as the interest.",
    "scenario": ""
  },
  {
    "num": 57,
    "ch": "Chapter 3",
    "q": "If an investor plans to hold a standard coupon-paying bond until maturity, which of the following risks is their primary concern during the holding period?",
    "opts": [
      "Interest rate risk (Price risk)",
      "Liquidity risk",
      "Reinvestment risk",
      "Foreign exchange risk"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> If held to maturity, the investor will receive the full par value back, minimizing price risk and liquidity risk. However, they face Reinvestment Risk—the danger that market interest rates will fall, forcing them to reinvest their periodic coupon payments at lower, less attractive rates.",
    "scenario": ""
  },
  {
    "num": 58,
    "ch": "Chapter 3",
    "q": "A bond with a par value of $1,000 has a coupon rate of 4% paid semi-annually. The current market price of the bond is $1,050. What is the bond's Current Yield?",
    "opts": [
      "3.81%",
      "4.00%",
      "4.20%",
      "8.00%"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 3 Q58</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 3.81%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Calculate the Total</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Annual Coupon</div><div class=\"calc-line\">= 4% of 1,000</div><div class=\"calc-line\">= 40.00. (Note: Even though it is paid semi-annually as 20 twice a year, the annual total is 40).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Identify</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Current Market Price</div><div class=\"calc-line\">= 1,050.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 5</div><div class=\"calc-working\"><div class=\"calc-line\">Current Yield</div><div class=\"calc-line\">= Annual Coupon ÷ Current Market Price</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 6</div><div class=\"calc-working\"><div class=\"calc-line\">Current Yield</div><div class=\"calc-line\">= 40 ÷ 1,050</div><div class=\"calc-line\">= 0.038095</div><div class=\"calc-line\">= 3.81%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Current Yield measures the annual income generated relative to the actual market price paid, ignoring the frequency of the payments.</div></div>",
    "scenario": ""
  },
  {
    "num": 59,
    "ch": "Chapter 3",
    "q": "Which of the following institutions is NOT considered one of the \"Big Three\" global credit rating agencies?",
    "opts": [
      "Standard & Poor's (S&P)",
      "Moody's Investors Service",
      "Fitch Ratings",
      "Morningstar"
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> The \"Big Three\" credit rating agencies that dominate the global market for evaluating and rating the creditworthiness of fixed-income securities are S&P, Moody's, and Fitch. Morningstar is primarily known for rating mutual funds and equities.",
    "scenario": ""
  },
  {
    "num": 60,
    "ch": "Chapter 3",
    "q": "What is the defining characteristic of a \"Convertible Bond\"?",
    "opts": [
      "It allows the issuer to convert the bond debt into a standard bank loan.",
      "It gives the bondholder the right to convert the bond into a specified number of shares of the issuing company's common stock.",
      "It automatically converts to a higher coupon rate if the company gets its credit rating downgraded.",
      "It can be converted into a different currency at maturity to avoid FX risk."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Convertible bonds offer a hybrid profile: they provide the downside protection and income of fixed debt, along with an embedded option allowing the investor to exchange the bond for company stock if the share price rises, capturing equity upside.",
    "scenario": ""
  },
  {
    "num": 61,
    "ch": "Chapter 4",
    "q": "What is the primary difference between Ordinary Shares (Common Stock) and Preference Shares (Preferred Stock)?",
    "opts": [
      "Ordinary shares guarantee a fixed dividend, while preference shares do not.",
      "Preference shares generally have voting rights, while ordinary shares do not.",
      "Preference shareholders have priority over ordinary shareholders in dividend payouts and liquidation.",
      "Ordinary shares cannot be traded on secondary markets."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Preference shares act somewhat like a hybrid between bonds and equities; they receive fixed dividends and have a higher claim on assets during bankruptcy than ordinary shares, but typically lack voting rights.",
    "scenario": ""
  },
  {
    "num": 62,
    "ch": "Chapter 4",
    "q": "Company ABC's stock is currently trading at $50.00 per share. Over the past 12 months, it has paid out $2.00 in dividends per share. What is its Dividend Yield?",
    "opts": [
      "2.00%",
      "4.00%",
      "25.00%",
      "50.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 4 Q62</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 4.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= (Annual Dividends per Share ÷ Price per Share) × 100</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= (2.00 ÷ 50.00) × 100</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= 0.04 × 100</div><div class=\"calc-line\">= 4.00%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Dividend yield measures the cash return an investor gets purely from dividends relative to the stock's current price.</div></div>",
    "scenario": ""
  },
  {
    "num": 63,
    "ch": "Chapter 4",
    "q": "A company reports an annual net income of $10 million and has 5 million shares outstanding. If the stock is currently trading at $40.00 per share, what is the Price-to-Earnings (P/E) ratio?",
    "opts": [
      "10x",
      "20x",
      "40x",
      "50x"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 4 Q63</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 20x</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Calculate Earnings Per Share (EPS)</div><div class=\"calc-line\">= Net Income ÷ Shares Outstanding</div><div class=\"calc-line\">= 10,000,000 ÷ 5,000,000</div><div class=\"calc-line\">= 2.00 per share.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">P ÷ E Ratio</div><div class=\"calc-line\">= Market Price per Share ÷ EPS</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">P ÷ E Ratio</div><div class=\"calc-line\">= 40.00 ÷ 2.00</div><div class=\"calc-line\">= 20x.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The P/E ratio indicates how much the market is willing to pay for every dollar of the company's earnings.</div></div>",
    "scenario": ""
  },
  {
    "num": 64,
    "ch": "Chapter 4",
    "q": "Using the Gordon Growth Model (Constant Dividend Discount Model), calculate the intrinsic value of a stock that just paid a dividend ($D_0$) of $1.50. The expected constant dividend growth rate (g) is 4%, and the investor's required rate of return (k) is 10%.",
    "opts": [
      "$25.00",
      "$26.00",
      "$37.50",
      "$39.00"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 4 Q64</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $26.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Calculate the expected dividend next year (D_1)</div><div class=\"calc-line\">= D_0 × (1 + g)</div><div class=\"calc-line\">= 1.50 × (1 + 0.04)</div><div class=\"calc-line\">= 1.56.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Value (P_0)</div><div class=\"calc-line\">= D_1 ÷ (k - g) Value (P_0)</div><div class=\"calc-line\">= 1.56 ÷ (0.10 - 0.04) Value (P_0)</div><div class=\"calc-line\">= 1.56 ÷ 0.06</div><div class=\"calc-line\">= 26.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The Gordon Growth Model values a stock based on the present value of its infinite future dividend payments, assuming a constant growth rate.</div></div>",
    "scenario": ""
  },
  {
    "num": 65,
    "ch": "Chapter 4",
    "q": "Company XYZ announces a 2-for-1 stock split. If an investor holds 100 shares priced at $120 each before the split, what is their position immediately after the split?",
    "opts": [
      "100 shares at $60 each",
      "200 shares at $120 each",
      "200 shares at $60 each",
      "50 shares at $240 each"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A stock split increases the number of shares while proportionally decreasing the share price. The total value of the investment remains unchanged ($12,000).",
    "scenario": ""
  },
  {
    "num": 66,
    "ch": "Chapter 4",
    "q": "Which of the following describes a \"Rights Issue\"?",
    "opts": [
      "Offering new shares to the general public to raise capital.",
      "Offering existing shareholders the right to buy additional shares, usually at a discount, in proportion to their current holdings.",
      "Rewarding executives with stock options.",
      "Buying back shares from the open market."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A rights issue allows existing shareholders to maintain their proportional ownership without being diluted when a company issues new equity to raise capital.",
    "scenario": ""
  },
  {
    "num": 67,
    "ch": "Chapter 4",
    "q": "An investor is utilizing the Capital Asset Pricing Model (CAPM). The Risk-Free rate is 3%, the expected Market Return is 10%, and the stock's Beta is 1.2. What is the stock's Expected Return?",
    "opts": [
      "10.00%",
      "11.40%",
      "13.00%",
      "15.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 4 Q67</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 11.40%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Risk-Free Rate (R_f)</div><div class=\"calc-line\">= 3% Expected Market Return (R_m)</div><div class=\"calc-line\">= 10% Beta (β)</div><div class=\"calc-line\">= 1.2</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Expected Return</div><div class=\"calc-line\">= R_f + β × (R_m - R_f)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Expected Return</div><div class=\"calc-line\">= 3% + 1.2 × (10% - 3%)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Expected Return</div><div class=\"calc-line\">= 3% + 1.2 × (7%)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 5</div><div class=\"calc-working\"><div class=\"calc-line\">Expected Return</div><div class=\"calc-line\">= 3% + 8.40%</div><div class=\"calc-line\">= 11.40%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> CAPM calculates the required return based on the asset's systemic risk (beta) relative to the market premium.</div></div>",
    "scenario": ""
  },
  {
    "num": 68,
    "ch": "Chapter 4",
    "q": "What does a Beta of 1.5 indicate about a stock?",
    "opts": [
      "The stock is 50% less volatile than the overall market.",
      "The stock is 50% more volatile than the overall market.",
      "The stock guarantees a 1.5% return over the risk-free rate.",
      "The stock pays dividends 1.5 times a year."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Beta measures systematic risk. A beta of 1.0 means the stock moves exactly with the market. A beta of 1.5 means it is historically 50% more volatile than the benchmark index.",
    "scenario": ""
  },
  {
    "num": 69,
    "ch": "Chapter 4",
    "q": "Which metric is calculated by dividing a company's Net Income by its Shareholder's Equity?",
    "opts": [
      "Return on Assets (ROA)",
      "Return on Equity (ROE)",
      "Debt-to-Equity Ratio",
      "Net Profit Margin"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Return on Equity (ROE) measures a corporation's profitability by revealing how much profit a company generates with the money shareholders have invested.",
    "scenario": ""
  },
  {
    "num": 70,
    "ch": "Chapter 4",
    "q": "An investor places a \"Limit Order\" to buy a stock at $50.00. The current market price is $55.00. Which of the following is true?",
    "opts": [
      "The order will be executed immediately at $55.00.",
      "The order will only execute if the price drops to $50.00 or lower.",
      "The order is invalid and will be rejected by the exchange.",
      "The order guarantees that the investor will eventually buy the stock."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A limit buy order dictates the maximum price the investor is willing to pay. It will remain pending until the market price falls to meet the limit price (or better). It does not guarantee execution if the price never drops to that level.",
    "scenario": ""
  },
  {
    "num": 71,
    "ch": "Chapter 5",
    "q": "In the FX quote EUR/USD = 1.1050, which currency is the base currency and which is the quote (term) currency?",
    "opts": [
      "EUR is the quote currency; USD is the base currency.",
      "EUR is the base currency; USD is the quote currency.",
      "Both are considered base currencies in European markets.",
      "USD is the base currency; EUR is the quote currency."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In an FX pair, the first currency listed (EUR) is always the base currency (representing 1 unit), and the second currency (USD) is the quote or term currency (representing the variable amount).",
    "scenario": ""
  },
  {
    "num": 72,
    "ch": "Chapter 5",
    "q": "A dealer quotes USD/SGD at 1.3510 / 1.3515. At what rate can a client BUY US Dollars (USD) from the dealer?",
    "opts": [
      "1.3510",
      "1.3512",
      "1.3515",
      "1.3525"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> The client must buy at the dealer's Ask (offer) rate, which is always the higher price in the quote (1.3515). The dealer buys at the Bid (1.3510).",
    "scenario": ""
  },
  {
    "num": 73,
    "ch": "Chapter 5",
    "q": "The EUR/USD exchange rate moves from 1.1050 to 1.1075. How many \"pips\" has the base currency moved?",
    "opts": [
      "2.5 pips",
      "25 pips",
      "250 pips",
      "2,500 pips"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In standard FX pairs (excluding JPY), a \"pip\" is the fourth decimal place (0.0001). The difference is 1.1075 - 1.1050 = 0.0025, which equates to 25 pips.",
    "scenario": ""
  },
  {
    "num": 74,
    "ch": "Chapter 5",
    "q": "Given the following spot rates: AUD/USD = 0.7000 and USD/SGD = 1.3500. What is the calculated cross rate for AUD/SGD?",
    "opts": [
      "0.5185",
      "0.9450",
      "1.9285",
      "2.0500"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 5 Q74</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 0.9450</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">AUD ÷ SGD</div><div class=\"calc-line\">= 0.7000 × 1.3500</div><div class=\"calc-line\">= 0.9450.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> To find the AUD/SGD cross rate, you multiply the two rates because the USD terms cancel each other out: (AUD/USD) x (USD/SGD) = AUD/SGD.</div></div>",
    "scenario": ""
  },
  {
    "num": 75,
    "ch": "Chapter 5",
    "q": "Given the spot rates: EUR/USD = 1.1000 and GBP/USD = 1.2500. What is the cross rate for EUR/GBP?",
    "opts": [
      "0.8800",
      "1.1360",
      "1.3750",
      "2.3500"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 5 Q75</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 0.8800</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">EUR ÷ GBP</div><div class=\"calc-line\">= 1.1000 ÷ 1.2500</div><div class=\"calc-line\">= 0.8800.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> To find EUR/GBP, you divide the EUR/USD rate by the GBP/USD rate so the USD terms cancel out: (EUR/USD) / (GBP/USD).</div></div>",
    "scenario": ""
  },
  {
    "num": 76,
    "ch": "Chapter 5",
    "q": "What is the standard settlement period (Value Date) for most spot FX transactions?",
    "opts": [
      "T+0 (Same day)",
      "T+1 (One business day)",
      "T+2 (Two business days)",
      "T+3 (Three business days)"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> The standard settlement for most major spot foreign exchange transactions is two business days after the trade date (T+2).",
    "scenario": ""
  },
  {
    "num": 77,
    "ch": "Chapter 5",
    "q": "If interest rates in the US (USD) are 5% and interest rates in Europe (EUR) are 2%, what will the EUR/USD forward market reflect?",
    "opts": [
      "EUR will trade at a forward discount against the USD.",
      "EUR will trade at a forward premium against the USD.",
      "The forward rate will perfectly equal the spot rate.",
      "The USD will trade at a forward premium against the EUR."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> According to Interest Rate Parity, the currency with the lower interest rate (EUR) must trade at a forward premium against the currency with the higher interest rate (USD) to prevent arbitrage.",
    "scenario": ""
  },
  {
    "num": 78,
    "ch": "Chapter 5",
    "q": "An investor executes a \"Non-Deliverable Forward\" (NDF). What happens at maturity?",
    "opts": [
      "The physical currencies are exchanged at the pre-agreed forward rate.",
      "The contract is rolled over indefinitely.",
      "There is no physical delivery; the difference between the contracted forward rate and the prevailing spot rate is settled in a major convertible currency (usually USD).",
      "The investor receives shares of a foreign company equivalent to the contract value."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> NDFs are used for currencies with capital controls (like the Indian Rupee or Chinese Yuan). They cash-settle the net profit/loss in a freely traded currency instead of physically delivering the restricted currency.",
    "scenario": ""
  },
  {
    "num": 79,
    "ch": "Chapter 5",
    "q": "The spot rate for GBP/USD is 1.3000. The 3-month forward points are quoted as -40 (or 40 points discount). What is the outright 3-month forward rate?",
    "opts": [
      "1.2600",
      "1.2960",
      "1.3040",
      "1.3400"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 5 Q79</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 1.2960</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Forward Rate</div><div class=\"calc-line\">= Spot Rate + (Forward Points)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Forward Rate</div><div class=\"calc-line\">= 1.3000 - 0.0040</div><div class=\"calc-line\">= 1.2960.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Forward points are added if at a premium, and subtracted if at a discount. 40 pips = 0.0040.</div></div>",
    "scenario": ""
  },
  {
    "num": 80,
    "ch": "Chapter 5",
    "q": "What is an FX Swap?",
    "opts": [
      "Exchanging equity for foreign currency.",
      "The simultaneous purchase and sale of identical amounts of one currency for another, with two different value dates (usually spot and forward).",
      "A contract that gives the right, but not the obligation, to buy a currency.",
      "Exchanging a fixed interest rate loan for a floating interest rate loan."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> An FX swap involves a spot transaction paired with a reverse forward transaction. It is primarily used by institutions to manage short-term liquidity without taking on currency exposure.",
    "scenario": ""
  },
  {
    "num": 81,
    "ch": "Chapter 5",
    "q": "Which currency pair is historically known as the \"Cable\"?",
    "opts": [
      "USD/JPY",
      "EUR/USD",
      "GBP/USD",
      "AUD/USD"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> GBP/USD is nicknamed \"Cable\" dating back to the 19th century when the exchange rate between the US Dollar and the British Pound was transmitted via transatlantic telegraph cable.",
    "scenario": ""
  },
  {
    "num": 82,
    "ch": "Chapter 5",
    "q": "If a client expects the Japanese Yen (JPY) to appreciate strongly against the US Dollar (USD), what trade should the client execute?",
    "opts": [
      "Buy USD/JPY",
      "Sell USD/JPY",
      "Buy EUR/JPY",
      "Sell JPY/SGD"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In the USD/JPY pair, USD is the base. If the client expects JPY to strengthen (meaning it takes fewer Yen to buy one Dollar), the USD/JPY rate will fall. Therefore, the client should Sell USD/JPY.",
    "scenario": ""
  },
  {
    "num": 83,
    "ch": "Chapter 5",
    "q": "A Singaporean exporter will receive USD 1 million in 6 months. To hedge against the USD weakening against the SGD, what forward contract should they enter today?",
    "opts": [
      "Buy USD 6-month forward against SGD.",
      "Sell USD 6-month forward against SGD.",
      "Buy SGD spot today.",
      "Enter into a USD interest rate swap."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> To lock in the exchange rate and eliminate the risk of the USD depreciating over the next 6 months, the exporter must agree to Sell USD (and buy SGD) at a pre-determined forward rate.",
    "scenario": ""
  },
  {
    "num": 84,
    "ch": "Chapter 5",
    "q": "If a country's central bank unexpectedly raises its benchmark interest rate, what is the most likely immediate impact on its domestic currency in the FX spot market?",
    "opts": [
      "The currency will depreciate.",
      "The currency will appreciate.",
      "The currency will be pegged to gold.",
      "The exchange rate will not change."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Higher interest rates offer higher returns to foreign investors, attracting foreign capital. This increased demand typically causes the domestic currency to appreciate.",
    "scenario": ""
  },
  {
    "num": 85,
    "ch": "Chapter 5",
    "q": "What does the term \"Tom/Next\" (Tomorrow/Next) refer to in FX markets?",
    "opts": [
      "A trade executed today settling in one month.",
      "Rolling over a spot FX position to the next business day to avoid physical delivery.",
      "The time zone difference between Tokyo and New York.",
      "The interest rate charged on margin accounts."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Tom/Next stands for \"Tomorrow to the Next day.\" It is a short-term FX swap used to roll an open spot position forward by one day so the trader does not have to take physical delivery of the currency.",
    "scenario": ""
  },
  {
    "num": 86,
    "ch": "Chapter 5",
    "q": "Which of the following participants represents the largest volume of trading in the global FX market?",
    "opts": [
      "Retail tourists buying holiday money",
      "Interbank market (major commercial and investment banks)",
      "Central banks intervening in currency markets",
      "Multi-national corporations paying for imports"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The interbank market accounts for the vast majority of daily FX trading volume, driven by large banks trading with each other for proprietary purposes, hedging, and fulfilling client orders.",
    "scenario": ""
  },
  {
    "num": 87,
    "ch": "Chapter 5",
    "q": "What is \"Triangular Arbitrage\"?",
    "opts": [
      "Exploiting price discrepancies between three different stock exchanges.",
      "Exploiting an arbitrage opportunity resulting from a pricing discrepancy among three different currencies in the FX market.",
      "Using three different technical indicators to predict currency movements.",
      "A central bank policy involving three interest rate hikes."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Triangular arbitrage occurs when the quoted cross rate between two currencies does not align with the rate calculated via a third currency (usually the USD), allowing a risk-free profit by trading in a \"triangle.\"",
    "scenario": ""
  },
  {
    "num": 88,
    "ch": "Chapter 5",
    "q": "A currency quote of USD/CHF = 0.9500 means:",
    "opts": [
      "1 Swiss Franc equals 0.9500 US Dollars.",
      "1 US Dollar equals 0.9500 Swiss Francs.",
      "1 US Dollar equals 95.00 Swiss Francs.",
      "The Swiss Franc is pegged to the US Dollar at 95%."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> USD is the base currency. Therefore, 1 unit of the base currency (1 USD) equals 0.9500 units of the quote currency (CHF).",
    "scenario": ""
  },
  {
    "num": 89,
    "ch": "Chapter 5",
    "q": "In FX options, what does a \"Vanilla\" option refer to?",
    "opts": [
      "An option that has no expiration date.",
      "An option with a complex payout structure, like a barrier option.",
      "A standard European or American style option with no special or unusual features.",
      "An option that only settles in agricultural commodities."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> \"Vanilla\" refers to the most basic, standard type of financial instrument, as opposed to \"Exotic\" options which have complex conditions (like knock-ins or knock-outs).",
    "scenario": ""
  },
  {
    "num": 90,
    "ch": "Chapter 5",
    "q": "A trader goes Long 1 lot (100,000 units) of EUR/USD at 1.1500 and closes the position at 1.1550. What is the trader's profit in USD?",
    "opts": [
      "$50",
      "$500",
      "$5,000",
      "$50,000"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 5 Q90</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $500</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Difference</div><div class=\"calc-line\">= 1.1550 - 1.1500 = +0.0050 USD Trade size</div><div class=\"calc-line\">= 100,000 EUR Total Profit</div><div class=\"calc-line\">= 100,000 × 0.0050</div><div class=\"calc-line\">= 500.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The trader bought EUR at 1.1500 and sold at 1.1550, making a profit of 0.0050 USD per EUR traded.</div></div>",
    "scenario": ""
  },
  {
    "num": 91,
    "ch": "Chapter 6",
    "q": "What is the fundamental difference between a Futures contract and an Options contract?",
    "opts": [
      "Futures are traded over-the-counter (OTC), while options are on exchanges.",
      "Futures give the holder the right, but not the obligation, to act. Options are binding obligations.",
      "A Futures contract represents an obligation to buy or sell, whereas an Option provides the right (but not the obligation) to do so.",
      "Futures do not require margin, while options do."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Buying an option gives you a choice. Entering a futures contract obligates both parties to fulfill the contract at maturity unless they close out their positions beforehand.",
    "scenario": ""
  },
  {
    "num": 92,
    "ch": "Chapter 6",
    "q": "An investor buys a Call Option on Company XYZ stock with a strike price of $50, paying a premium of $3. At expiration, the stock is trading at $58. What is the intrinsic value of the option?",
    "opts": [
      "$0",
      "$3",
      "$5",
      "$8"
    ],
    "ans": 3,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 6 Q92</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> d. $8</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Intrinsic Value of a Call</div><div class=\"calc-line\">= Maximum of (Market Price - Strike Price, 0) Intrinsic Value</div><div class=\"calc-line\">= 58 - 50</div><div class=\"calc-line\">= 8.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Intrinsic value is the difference between the underlying asset's current market price and the strike price for an in-the-money option. It ignores the premium paid.</div></div>",
    "scenario": ""
  },
  {
    "num": 93,
    "ch": "Chapter 6",
    "q": "Using the data from Question 22 (Strike=$50, Premium=$3, Current Price=$58), what is the investor's net profit per share at expiration?",
    "opts": [
      "$3",
      "$5",
      "$8",
      "$11"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 6 Q93</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $5</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Option Payoff at Expiration</div><div class=\"calc-line\">= 58 - 50</div><div class=\"calc-line\">= 8 Less Premium Paid = -3</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Net Profit</div><div class=\"calc-line\">= 8 - 3</div><div class=\"calc-line\">= 5.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Net profit accounts for the initial cost (premium) paid to acquire the option.</div></div>",
    "scenario": ""
  },
  {
    "num": 94,
    "ch": "Chapter 6",
    "q": "An investor buys a Put Option with a strike price of $100 and pays a premium of $4. What is the investor's Break-Even price for the underlying stock at expiration?",
    "opts": [
      "$96",
      "$100",
      "$104",
      "$0"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 6 Q94</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. $96</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Break-Even (Put)</div><div class=\"calc-line\">= Strike Price - Premium Paid Break-Even</div><div class=\"calc-line\">= 100 - 4</div><div class=\"calc-line\">= 96.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> For a put option buyer to break even, the stock price must fall below the strike price by exactly the amount of the premium paid.</div></div>",
    "scenario": ""
  },
  {
    "num": 95,
    "ch": "Chapter 6",
    "q": "A call option is said to be \"Out-of-the-Money\" (OTM) when:",
    "opts": [
      "The strike price is exactly equal to the current market price of the underlying asset.",
      "The current market price of the underlying asset is below the strike price.",
      "The current market price of the underlying asset is above the strike price.",
      "The option is within 30 days of expiration."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A call option gives the right to buy. If the market price is lower than the strike price, it makes no financial sense to exercise the option (why buy at a higher strike price when you can buy cheaper in the market?), hence it is Out-of-the-Money.",
    "scenario": ""
  },
  {
    "num": 96,
    "ch": "Chapter 6",
    "q": "Which of the following \"Greeks\" measures an option's price sensitivity to changes in the implied volatility of the underlying asset?",
    "opts": [
      "Delta",
      "Gamma",
      "Theta",
      "Vega"
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Vega measures how much the price of an option will change for a 1% change in the underlying asset's implied volatility.",
    "scenario": ""
  },
  {
    "num": 97,
    "ch": "Chapter 6",
    "q": "What does \"Theta\" represent in option pricing?",
    "opts": [
      "The sensitivity of the option's price to interest rate changes.",
      "The rate of decline in the value of an option over time (time decay).",
      "The sensitivity of the option's Delta to changes in the underlying asset's price.",
      "The probability of the option expiring in-the-money."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Theta measures time decay. As an option approaches its expiration date, its time value erodes, which is quantified by Theta (usually a negative number for option buyers).",
    "scenario": ""
  },
  {
    "num": 98,
    "ch": "Chapter 6",
    "q": "An investor owns 100 shares of Stock A currently trading at $60. To generate additional income, the investor sells 1 Call Option on Stock A with a strike of $65, receiving a premium of $2. What is this strategy called?",
    "opts": [
      "Protective Put",
      "Long Straddle",
      "Covered Call",
      "Naked Call"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A Covered Call involves holding a long position in an asset and simultaneously selling (writing) call options on that same asset to generate premium income.",
    "scenario": ""
  },
  {
    "num": 99,
    "ch": "Chapter 6",
    "q": "Using the Covered Call data from Question 28 (Owns stock at $60, Sells $65 Call for $2), what is the investor's maximum potential profit per share?",
    "opts": [
      "$2",
      "$5",
      "$7",
      "Unlimited"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 6 Q99</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. $7</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum Stock Gain</div><div class=\"calc-line\">= Strike Price (65) - Purchase Price (60)</div><div class=\"calc-line\">= 5 Premium Received</div><div class=\"calc-line\">= 2 Max Profit</div><div class=\"calc-line\">= 5 + 2</div><div class=\"calc-line\">= 7.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The investor profits from the stock rising up to the strike price, plus they keep the premium. If the stock goes above $65, it will be called away.</div></div>",
    "scenario": ""
  },
  {
    "num": 100,
    "ch": "Chapter 6",
    "q": "What is the primary purpose of a \"Protective Put\" strategy?",
    "opts": [
      "To double the upside potential of a stock position.",
      "To limit the downside risk of a stock already owned by the investor.",
      "To generate premium income in a flat market.",
      "To bet heavily on the stock's price dropping to zero."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A Protective Put involves buying a put option on a stock you already own. It acts like an insurance policy, establishing a floor (strike price) below which the investor cannot lose further capital.",
    "scenario": ""
  },
  {
    "num": 101,
    "ch": "Chapter 6",
    "q": "In the Futures market, what is the process of settling daily profits and losses called?",
    "opts": [
      "Margin Call",
      "Novation",
      "Mark-to-Market",
      "Physical Delivery"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Mark-to-market is the daily settlement process where the exchange calculates the daily gains or losses of a futures contract and adjusts the trader's margin account accordingly.",
    "scenario": ""
  },
  {
    "num": 102,
    "ch": "Chapter 6",
    "q": "What is an \"Interest Rate Swap\"?",
    "opts": [
      "An agreement to exchange the principal amount of a loan in two different currencies.",
      "An agreement to exchange a stream of fixed interest payments for a stream of floating interest payments based on a notional principal.",
      "A contract granting the right to swap a bond for equity.",
      "An option that pays off if interest rates rise above a certain level."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The most common interest rate swap is a \"plain vanilla\" swap where one party pays a fixed interest rate and receives a floating rate (like SOFR or LIBOR), while the counterparty does the opposite.",
    "scenario": ""
  },
  {
    "num": 103,
    "ch": "Chapter 6",
    "q": "An options trader expects an upcoming earnings announcement to cause a massive price movement in Company XYZ's stock, but is unsure of the direction. Which strategy is most appropriate?",
    "opts": [
      "Covered Call",
      "Short Put",
      "Long Straddle",
      "Bear Put Spread"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A Long Straddle involves buying both a Call and a Put at the exact same strike price and expiration. The trader profits if the stock makes a massive move in either direction, sufficient to cover the cost of both premiums.",
    "scenario": ""
  },
  {
    "num": 104,
    "ch": "Chapter 6",
    "q": "The \"Delta\" of an At-The-Money (ATM) call option is typically closest to:",
    "opts": [
      "0.00",
      "+0.50",
      "+1.00",
      "-0.50"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> An At-The-Money call option has roughly a 50/50 chance of expiring in-the-money or out-of-the-money. Therefore, its Delta is usually around 0.50 (meaning it moves half a point for every 1 point move in the underlying).",
    "scenario": ""
  },
  {
    "num": 105,
    "ch": "Chapter 6",
    "q": "A \"Margin Call\" in futures trading occurs when:",
    "opts": [
      "The trader's account equity falls below the Initial Margin.",
      "The trader's account equity falls below the Maintenance Margin level.",
      "The futures contract reaches its final expiration date.",
      "The market experiences a \"limit up\" day."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> When daily mark-to-market losses cause the account balance to drop below the required Maintenance Margin, the broker issues a Margin Call, requiring the trader to deposit fresh funds to bring the balance back up to the Initial Margin level.",
    "scenario": ""
  },
  {
    "num": 106,
    "ch": "Chapter 6",
    "q": "A seller (writer) of a Naked Call option has:",
    "opts": [
      "Limited risk and limited profit potential.",
      "Limited risk and unlimited profit potential.",
      "Unlimited risk and limited profit potential.",
      "Unlimited risk and unlimited profit potential."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A naked call seller receives a fixed premium (limited profit). Because there is theoretically no limit to how high a stock's price can rise, and the seller doesn't own the underlying stock to cover the obligation, the potential loss is theoretically unlimited.",
    "scenario": ""
  },
  {
    "num": 107,
    "ch": "Chapter 6",
    "q": "Which of the following best describes an \"American Style\" option?",
    "opts": [
      "It can only be traded on US stock exchanges.",
      "It can only be exercised exactly on the expiration date.",
      "It can be exercised at any time prior to and including the expiration date.",
      "It settles in US Dollars regardless of the underlying asset."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Unlike European options (which can only be exercised on the expiration date), American style options provide the flexibility to exercise the right at any point up to expiration.",
    "scenario": ""
  },
  {
    "num": 108,
    "ch": "Chapter 6",
    "q": "What is the \"Notional Amount\" in a swap contract?",
    "opts": [
      "The actual physical cash exchanged at the beginning of the swap.",
      "The premium paid to the swap dealer.",
      "The hypothetical principal amount used to calculate the periodic interest payments.",
      "The total loss incurred if a counterparty defaults."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> In interest rate swaps, the principal itself is never actually exchanged. It is merely a \"notional\" (theoretical) amount used as a base to calculate the cash flows that are exchanged.",
    "scenario": ""
  },
  {
    "num": 109,
    "ch": "Chapter 6",
    "q": "If an airline company wants to hedge against the risk of rising jet fuel prices over the next year, it should:",
    "opts": [
      "Sell oil futures contracts.",
      "Buy oil futures contracts.",
      "Buy put options on oil.",
      "Enter an interest rate swap."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The airline's risk is that fuel prices go up. By Buying (going Long) oil futures today, they lock in today's price, protecting their costs against future price spikes.",
    "scenario": ""
  },
  {
    "num": 110,
    "ch": "Chapter 6",
    "q": "A Credit Default Swap (CDS) is most similar to which of the following traditional financial products?",
    "opts": [
      "A mutual fund",
      "A mortgage",
      "An insurance policy against bond default",
      "A currency forward"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A CDS allows an investor to \"buy protection\" (pay a periodic premium) against the risk that a specific corporate or sovereign bond will default. If default occurs, the CDS seller compensates the buyer, functioning much like insurance.",
    "scenario": ""
  },
  {
    "num": 111,
    "ch": "Chapter 7",
    "q": "What is the primary defining characteristic of an \"open-ended\" investment fund (Unit Trust)?",
    "opts": [
      "It trades on a secondary stock exchange like a regular stock.",
      "It issues a fixed number of shares at the time of its initial public offering.",
      "It can issue and redeem an unlimited number of units directly with investors based on the fund's Net Asset Value (NAV).",
      "It is legally prohibited from investing in equities."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Open-ended funds continuously create new units when investors buy in, and cancel units when investors sell (redeem), transacting directly at the day's calculated NAV.",
    "scenario": ""
  },
  {
    "num": 112,
    "ch": "Chapter 7",
    "q": "A Unit Trust has total assets of $150 million and total liabilities of $10 million. If there are 20 million units outstanding, what is the Net Asset Value (NAV) per unit?",
    "opts": [
      "$7.00",
      "$7.50",
      "$8.00",
      "$15.00"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 7 Q112</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. $7.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Calculate Net Assets</div><div class=\"calc-line\">= Total Assets - Total Liabilities</div><div class=\"calc-line\">= 150,000,000 - 10,000,000</div><div class=\"calc-line\">= 140,000,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">NAV per unit</div><div class=\"calc-line\">= Net Assets ÷ Number of Units Outstanding NAV per unit</div><div class=\"calc-line\">= 140,000,000 ÷ 20,000,000</div><div class=\"calc-line\">= 7.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> NAV per unit represents the underlying per-share value of the fund's net assets.</div></div>",
    "scenario": ""
  },
  {
    "num": 113,
    "ch": "Chapter 7",
    "q": "An investor wants to invest $10,000 into a mutual fund that charges a 5% front-end load (sales charge). How much of the investor's capital is actually invested in the fund's underlying assets?",
    "opts": [
      "$500",
      "$9,500",
      "$10,000",
      "$10,500"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 7 Q113</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $9,500</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Sales Charge</div><div class=\"calc-line\">= 5% of 10,000</div><div class=\"calc-line\">= 500. Actually Invested</div><div class=\"calc-line\">= Initial Amount - Sales Charge</div><div class=\"calc-line\">= 10,000 - 500</div><div class=\"calc-line\">= 9,500.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> A front-end load is a fee deducted from the initial investment amount before the money is put to work in the market.</div></div>",
    "scenario": ""
  },
  {
    "num": 114,
    "ch": "Chapter 7",
    "q": "Which metric measures the total costs of operating a fund (including management fees, legal, and auditing fees) as a percentage of its average net assets?",
    "opts": [
      "Front-end load",
      "Bid-offer spread",
      "Total Expense Ratio (TER)",
      "High-water mark"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> The Total Expense Ratio (TER) gives investors a clear picture of the annual drag on the fund's performance due to administrative and management costs.",
    "scenario": ""
  },
  {
    "num": 115,
    "ch": "Chapter 7",
    "q": "What is the primary difference between a Unit Trust and an Exchange Traded Fund (ETF)?",
    "opts": [
      "ETFs are always actively managed, while Unit Trusts are always passive.",
      "Unit Trusts trade continuously on an exchange throughout the day, while ETFs price only once at the end of the day.",
      "ETFs trade on a stock exchange throughout the day like individual stocks, whereas Unit Trusts are priced and transacted only once a day at the end-of-day NAV.",
      "ETFs charge a 20% performance fee, whereas Unit Trusts do not."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Intraday liquidity is the hallmark of an ETF, allowing investors to buy or sell at fluctuating market prices during exchange hours. Unit Trusts process all daily orders at a single closing NAV.",
    "scenario": ""
  },
  {
    "num": 116,
    "ch": "Chapter 7",
    "q": "If an actively managed equity fund has a \"Tracking Error\" of 5%, what does this indicate?",
    "opts": [
      "The fund manager made 5% calculation errors in the NAV.",
      "The fund's returns deviated from its benchmark index by an annualized standard deviation of 5%.",
      "The fund guarantees a return of 5% above the benchmark.",
      "The fund is perfectly replicating the benchmark index."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Tracking error measures how closely a fund follows its benchmark. A higher tracking error indicates a higher degree of active management and deviation from the index.",
    "scenario": ""
  },
  {
    "num": 117,
    "ch": "Chapter 7",
    "q": "A fund's NAV per unit is $10.00. The fund manager declares a dividend distribution of $0.50 per unit. Assuming no market movements, what will the NAV per unit be on the ex-dividend date?",
    "opts": [
      "$9.50",
      "$10.00",
      "$10.50",
      "$11.00"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 7 Q117</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. $9.50</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Ex-Dividend NAV</div><div class=\"calc-line\">= Previous NAV - Dividend Payout Ex-Dividend NAV</div><div class=\"calc-line\">= 10.00 - 0.50</div><div class=\"calc-line\">= 9.50.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> When a fund pays out a dividend, cash leaves the fund's asset pool, causing the NAV to drop by the exact amount of the dividend distributed.</div></div>",
    "scenario": ""
  },
  {
    "num": 118,
    "ch": "Chapter 7",
    "q": "What is an \"Umbrella Fund\"?",
    "opts": [
      "A fund that solely invests in insurance companies.",
      "A master fund structure that contains multiple distinct sub-funds (compartments), allowing investors to switch between sub-funds cheaply and easily.",
      "A fund specifically designed to protect against downside risk using derivatives.",
      "A completely unregulated offshore fund."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Umbrella funds offer administrative efficiency. Investors can switch their capital among the different sub-funds (e.g., from an equity sub-fund to a bond sub-fund) within the same umbrella family, usually at a reduced fee.",
    "scenario": ""
  },
  {
    "num": 119,
    "ch": "Chapter 7",
    "q": "Which of the following best describes \"Passive Management\"?",
    "opts": [
      "Relying heavily on macroeconomic forecasting to time the market.",
      "Seeking to match the return and risk characteristics of a specific market index by holding the same securities in the same proportions.",
      "Hiring multiple sub-managers to actively trade high-yield bonds.",
      "Executing high-frequency arbitrage trades."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Passive managers (like index fund managers) do not try to \"beat\" the market. They aim to replicate an index's performance, resulting in lower turnover and lower management fees.",
    "scenario": ""
  },
  {
    "num": 120,
    "ch": "Chapter 7",
    "q": "What is \"Bid-Offer Spread\" in the context of dual-priced Unit Trusts?",
    "opts": [
      "The difference between the fund's total assets and liabilities.",
      "The difference between the price at which investors buy units (Offer) and the price at which they sell units back to the manager (Bid).",
      "The management fee charged annually.",
      "The difference between the fund's yield and the risk-free rate."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In a dual-priced fund, the manager quotes a higher Offer price (for buying) and a lower Bid price (for selling). The spread acts as a front-end sales charge to cover distribution costs.",
    "scenario": ""
  },
  {
    "num": 121,
    "ch": "Chapter 7",
    "q": "What is the primary role of the Trustee in a Unit Trust structure?",
    "opts": [
      "To select the individual stocks and bonds for the fund's portfolio.",
      "To safeguard the fund's assets and ensure the fund manager acts in accordance with the trust deed.",
      "To market the fund to retail investors.",
      "To guarantee the fund's performance against market losses."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The trustee is an independent party (usually a large bank or trust company) that holds the fund's assets in safekeeping to protect investors in case the fund management company goes bankrupt or acts fraudulently.",
    "scenario": ""
  },
  {
    "num": 122,
    "ch": "Chapter 7",
    "q": "Most open-ended Unit Trusts in Singapore operate on a \"Forward Pricing\" basis. What does this mean for an investor submitting a buy order at 11:00 AM on a Tuesday?",
    "opts": [
      "They will buy at Monday's closing price.",
      "They will buy at the exact price of the underlying assets at 11:00 AM on Tuesday.",
      "They will buy at Tuesday's closing Net Asset Value (NAV), which will only be calculated at the end of the day.",
      "They will negotiate a forward contract price with the fund manager."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Forward pricing ensures fairness. Investors do not know the exact price they will get when they submit the order; the transaction is executed at the NAV calculated at the close of the market on that same business day.",
    "scenario": ""
  },
  {
    "num": 123,
    "ch": "Chapter 7",
    "q": "A Unit Trust has a daily dealing cut-off time of 3:00 PM. If an investor submits a redemption request at 4:30 PM on Wednesday, when will the transaction be priced?",
    "opts": [
      "At Wednesday's closing NAV.",
      "At Thursday's closing NAV.",
      "At the NAV calculated on Friday morning.",
      "It will be rejected and the investor must re-submit the form the next day."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Any orders received after the designated daily cut-off time are automatically rolled over and treated as if they were received on the next business day (in this case, Thursday).",
    "scenario": ""
  },
  {
    "num": 124,
    "ch": "Chapter 7",
    "q": "Which document is designed to provide investors with a concise, easily digestible monthly update on a fund's performance, top 10 holdings, asset allocation, and expense ratio?",
    "opts": [
      "The Trust Deed",
      "The Prospectus",
      "The Fund Fact Sheet",
      "The Product Highlights Sheet (PHS)"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> While the Prospectus and PHS are formal offering documents provided at the point of sale, the Fund Fact Sheet is an ongoing, usually monthly, marketing document that keeps existing and prospective investors updated on the fund's current status.",
    "scenario": ""
  },
  {
    "num": 125,
    "ch": "Chapter 7",
    "q": "Under the Monetary Authority of Singapore (MAS) regulations, a Unit Trust that extensively uses complex derivatives for purposes other than efficient portfolio management is classified as a:",
    "opts": [
      "Real Estate Investment Trust (REIT)",
      "Specified Investment Product (SIP)",
      "Excluded Investment Product (EIP)",
      "Guaranteed Fund"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Complex funds that use derivatives extensively or have non-traditional structures are classified as SIPs, meaning they carry higher or more complex risks than traditional funds.",
    "scenario": ""
  },
  {
    "num": 126,
    "ch": "Chapter 7",
    "q": "Because a complex fund is classified as a Specified Investment Product (SIP), what must a financial adviser do before recommending it to a retail client?",
    "opts": [
      "Conduct a Customer Knowledge Assessment (CKA) to ensure the client understands the risks.",
      "Force the client to pay a higher front-end load.",
      "Obtain approval directly from the MAS.",
      "Ensure the client has at least $1 million in net worth."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> MAS rules dictate that financial advisers must conduct a CKA to assess whether a retail client has the educational background, working experience, or investment experience to understand the risks of SIPs.",
    "scenario": ""
  },
  {
    "num": 127,
    "ch": "Chapter 7",
    "q": "What is the definition of a \"Single Pricing\" mechanism in a Unit Trust?",
    "opts": [
      "The fund only invests in a single asset class.",
      "The fund uses the exact same NAV price for both the issuance (buying) and realization (selling) of units.",
      "The fund manager charges a single management fee of 1% per year.",
      "The fund can only be bought once a year."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Unlike dual-pricing (which has a bid-offer spread), single pricing uses one NAV for all transactions. If there is a front-end sales charge, it is calculated separately and added to the NAV amount.",
    "scenario": ""
  },
  {
    "num": 128,
    "ch": "Chapter 7",
    "q": "What is the primary mathematical benefit of investing in a Unit Trust via a Regular Savings Plan (RSP)?",
    "opts": [
      "It legally exempts the investor from paying capital gains tax.",
      "It guarantees a minimum return of 4% per annum.",
      "It utilizes \"Dollar-Cost Averaging,\" where the investor automatically buys more units when prices are low and fewer units when prices are high.",
      "It eliminates the fund's total expense ratio."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> By investing a fixed amount of money every month regardless of market conditions, Dollar-Cost Averaging smooths out market volatility and removes the emotional stress of trying to \"time the market.\"",
    "scenario": ""
  },
  {
    "num": 129,
    "ch": "Chapter 7",
    "q": "An investor wants to use their CPF Ordinary Account (OA) monies to invest in a Unit Trust. What is the primary condition that the fund must meet?",
    "opts": [
      "It must guarantee the principal amount.",
      "It must be an offshore fund registered in the Cayman Islands.",
      "It must be officially included under the CPF Investment Scheme (CPFIS).",
      "It must have a minimum 10-year track record."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> CPF monies cannot be invested in just any fund. The Unit Trust must be heavily vetted and approved by the CPF Board to be included in the CPFIS list of approved products.",
    "scenario": ""
  },
  {
    "num": 130,
    "ch": "Chapter 7",
    "q": "When an investor decides to sell (redeem) their units in a standard Singapore Unit Trust, how is their payout calculated?",
    "opts": [
      "Number of Units * (Current Market Price of the best-performing stock in the fund)",
      "Number of Units * (Realization Price), minus any applicable realization/redemption fees.",
      "Number of Units * (Initial Purchase Price)",
      "The manager auctions the units to other investors and pays the average bid."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The payout is based on the fund's Realization Price (which is the NAV per unit) on the day the order is processed, less any back-end load or redemption fees stipulated in the prospectus.",
    "scenario": ""
  },
  {
    "num": 131,
    "ch": "Chapter 8",
    "q": "Which of the following is the primary reason an investor adds Alternative Investments (like Hedge Funds or Private Equity) to a traditional portfolio?",
    "opts": [
      "To guarantee a fixed rate of interest.",
      "To increase the overall liquidity of the portfolio.",
      "To achieve diversification due to their historically lower correlation with traditional stocks and bonds.",
      "To benefit from heavy regulatory protection and transparency."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Alternatives typically behave differently than standard equity and bond markets. Adding low-correlation assets to a portfolio improves its overall risk-adjusted return (Efficient Frontier).",
    "scenario": ""
  },
  {
    "num": 132,
    "ch": "Chapter 8",
    "q": "A hedge fund uses a standard \"2 and 20\" fee structure. If an investor places $1,000,000 into the fund, what is the annual management fee?",
    "opts": [
      "$2,000",
      "$20,000",
      "$200,000",
      "$220,000"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 8 Q132</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $20,000</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Management Fee</div><div class=\"calc-line\">= 1,000,000 × 2% (0.02)</div><div class=\"calc-line\">= 20,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The &quot;2&quot; in the 2/20 structure refers to a 2% flat annual management fee charged on the total Assets Under Management (AUM), regardless of the fund's performance.</div></div>",
    "scenario": ""
  },
  {
    "num": 133,
    "ch": "Chapter 8",
    "q": "What is the purpose of a \"High-Water Mark\" in a hedge fund?",
    "opts": [
      "To ensure the manager cannot charge a performance fee on profits that merely recover past losses.",
      "To set the absolute maximum amount of leverage the fund can use.",
      "To guarantee a minimum level of return to the investors.",
      "To cap the maximum size of the fund."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> A high-water mark protects investors. If a fund's value drops, the manager must generate enough returns to bring the NAV back above its highest historical peak (the high-water mark) before they can start charging the 20% performance fee again.",
    "scenario": ""
  },
  {
    "num": 134,
    "ch": "Chapter 8",
    "q": "A hedge fund has a high-water mark of $120.00 per share. At the end of the year, the NAV before performance fees is $130.00. The fund charges a 20% performance fee. What is the performance fee deducted per share?",
    "opts": [
      "$2.00",
      "$2.40",
      "$24.00",
      "$26.00"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 8 Q134</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. $2.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Eligible Profit</div><div class=\"calc-line\">= Current NAV - High-Water Mark</div><div class=\"calc-line\">= 130.00 - 120.00</div><div class=\"calc-line\">= 10.00. Performance Fee</div><div class=\"calc-line\">= 20% of Eligible Profit</div><div class=\"calc-line\">= 0.20 × 10.00</div><div class=\"calc-line\">= 2.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The performance fee is only calculated on the new profit generated above the high-water mark.</div></div>",
    "scenario": ""
  },
  {
    "num": 135,
    "ch": "Chapter 8",
    "q": "In Private Equity, what does the \"J-Curve\" effect describe?",
    "opts": [
      "The sudden spike in liquidity when a company goes public.",
      "The tendency for private equity funds to post negative returns in their early years due to management fees and initial investment costs, followed by steep positive returns as investments are harvested later.",
      "The mathematical calculation used to determine the hurdle rate.",
      "The shape of the yield curve during an economic expansion."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In the early years of a PE fund, capital is drawn down to make investments and pay fees before any portfolio companies are sold at a profit, making the cumulative return graph dip down before rising sharply (shaped like a \"J\").",
    "scenario": ""
  },
  {
    "num": 136,
    "ch": "Chapter 8",
    "q": "What is a \"Capital Call\" (or Drawdown) in Private Equity?",
    "opts": [
      "A demand by the limited partners to fire the general partner.",
      "The legal process of an Initial Public Offering (IPO).",
      "The fund manager asking investors to provide a portion of their previously committed capital so the fund can make a new investment.",
      "The final distribution of profits at the end of the fund's life."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> PE investors do not provide all their money upfront. They make a \"commitment,\" and the manager issues a \"capital call\" only when they have found a specific private company to buy.",
    "scenario": ""
  },
  {
    "num": 137,
    "ch": "Chapter 8",
    "q": "Which hedge fund strategy seeks to profit from pricing anomalies between related securities, often triggered by corporate events like mergers, acquisitions, or bankruptcies?",
    "opts": [
      "Global Macro",
      "Dedicated Short Bias",
      "Event-Driven",
      "Managed Futures"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Event-Driven strategies focus on specific corporate events. A classic example is Merger Arbitrage, where the fund buys the stock of a target company and shorts the stock of the acquiring company.",
    "scenario": ""
  },
  {
    "num": 138,
    "ch": "Chapter 8",
    "q": "An investor buys shares in a Real Estate Investment Trust (REIT) priced at $20.00. The REIT pays an annual dividend of $1.50 per share. What is the dividend yield?",
    "opts": [
      "1.50%",
      "7.50%",
      "15.00%",
      "20.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 8 Q138</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 7.50%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= (Annual Dividend ÷ Share Price) × 100</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= (1.50 ÷ 20.00) × 100</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= 0.075 × 100</div><div class=\"calc-line\">= 7.50%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> REITs are favored by income-seeking investors because they are legally required to distribute the majority of their taxable income as dividends.</div></div>",
    "scenario": ""
  },
  {
    "num": 139,
    "ch": "Chapter 8",
    "q": "Why are commodities often considered a good hedge against inflation?",
    "opts": [
      "Because they pay a fixed quarterly dividend.",
      "Because commodity prices generally rise when the cost of living and inflation increases.",
      "Because central banks guarantee the price of precious metals.",
      "Because they are highly correlated with long-term government bonds."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Commodities are physical assets (like oil, gold, wheat). As inflation rises, the cost of these basic raw materials rises with it, preserving the investor's purchasing power.",
    "scenario": ""
  },
  {
    "num": 140,
    "ch": "Chapter 8",
    "q": "What is an \"Illiquidity Premium\"?",
    "opts": [
      "The fee paid to a broker for executing a trade quickly.",
      "The extra yield or return an investor expects to receive for holding an asset that cannot be easily or quickly sold for cash.",
      "The penalty charged for withdrawing from a mutual fund early.",
      "The tax levied on real estate transactions."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Alternative investments (like PE and real estate) lock up investor capital for years. Investors demand a higher expected return (a premium) as compensation for this lack of liquidity compared to highly liquid public stocks.",
    "scenario": ""
  },
  {
    "num": 141,
    "ch": "Chapter 8",
    "q": "A hedge fund strategy that places directional bets on entire country economies, currency trends, and interest rates using macroeconomic principles is called:",
    "opts": [
      "Global Macro",
      "Equity Market Neutral",
      "Convertible Arbitrage",
      "Distressed Securities"
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Global Macro funds (like those famously run by George Soros or Ray Dalio) use top-down economic analysis to bet on massive global shifts using FX, bonds, equities, and commodities.",
    "scenario": ""
  },
  {
    "num": 142,
    "ch": "Chapter 8",
    "q": "In the context of a Private Equity fund, what is the \"Vintage Year\"?",
    "opts": [
      "The year the underlying company was originally founded.",
      "The year the Private Equity fund makes its final distribution and closes.",
      "The year the Private Equity fund is legally formed and makes its first capital drawdown.",
      "The year the investor decides to sell their stake in the secondary market."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> The \"Vintage Year\" allows investors to compare the performance of different PE funds that began operating and deploying capital during the same economic cycle.",
    "scenario": ""
  },
  {
    "num": 143,
    "ch": "Chapter 8",
    "q": "What is a \"Hurdle Rate\"?",
    "opts": [
      "The maximum percentage of assets a fund can hold in cash.",
      "The minimum annualized rate of return that a fund manager must achieve before they are allowed to charge a performance fee.",
      "The interest rate charged by prime brokers on margin loans.",
      "The minimum credit rating required for a bond to be investment grade."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A hurdle rate ensures that managers are only rewarded for generating significant, out-sized returns, rather than just matching the risk-free rate. If the hurdle is 5%, they only get performance fees on profits above 5%.",
    "scenario": ""
  },
  {
    "num": 144,
    "ch": "Chapter 8",
    "q": "Which of the following is a key characteristic of a \"Fund of Funds\" (FoF)?",
    "opts": [
      "It invests directly in start-up tech companies.",
      "It charges zero management fees.",
      "It pools investor capital to invest in a portfolio of other hedge funds or private equity funds, providing instant diversification.",
      "It only holds physical real estate properties."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A Fund of Funds gives smaller investors access to top-tier hedge funds they couldn't afford individually, and diversifies manager risk. However, it usually introduces a double-layer of fees.",
    "scenario": ""
  },
  {
    "num": 145,
    "ch": "Chapter 8",
    "q": "An Alternative Investment fund limits redemptions by only allowing investors to withdraw a maximum of 10% of the fund's total assets in any given quarter. This liquidity management tool is known as a:",
    "opts": [
      "Side Pocket",
      "Lock-up Period",
      "Gate (or Redemption Gate)",
      "Clawback provision"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A \"Gate\" prevents a \"run on the fund\" during a crisis. By gating redemptions, the manager avoids being forced to fire-sell illiquid assets at heavily depressed prices to meet massive withdrawal requests.",
    "scenario": ""
  },
  {
    "num": 146,
    "ch": "Chapter 8",
    "q": "A Private Equity \"Clawback\" provision is designed to:",
    "opts": [
      "Prevent limited partners from selling their shares.",
      "Require the General Partner (manager) to return previously paid performance fees if the fund ultimately underperforms later in its life cycle, ensuring the profit split matches the final agreement.",
      "Force the target company to fire its CEO.",
      "Accelerate the vesting schedule of employee stock options."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> If a manager has a great Year 1 and takes a huge performance fee, but the fund loses money in Year 3, the clawback forces the manager to return the excess fees to the investors upon the fund's liquidation.",
    "scenario": ""
  },
  {
    "num": 147,
    "ch": "Chapter 8",
    "q": "Which of the following is an example of an indirect real estate investment?",
    "opts": [
      "Buying a physical apartment building to rent out.",
      "Purchasing a plot of vacant land.",
      "Buying shares in a publicly listed Real Estate Investment Trust (REIT).",
      "Buying a residential home to live in."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Direct real estate involves buying the physical property. Indirect real estate involves buying financial securities (like REIT shares or real estate mutual funds) that represent ownership in a portfolio of properties.",
    "scenario": ""
  },
  {
    "num": 148,
    "ch": "Chapter 8",
    "q": "What does \"Contango\" mean in the commodities futures market?",
    "opts": [
      "The spot price is higher than the futures price.",
      "The futures price is higher than the current spot price, resulting in an upward-sloping forward curve.",
      "The commodity is physically undeliverable.",
      "The central bank has intervened to fix the price."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Contango is a normal market situation for non-perishable commodities. The future price is higher than the spot price due to the \"Cost of Carry\" (storage costs, insurance, and financing) incurred to hold the physical commodity over time.",
    "scenario": ""
  },
  {
    "num": 149,
    "ch": "Chapter 8",
    "q": "A Hedge Fund utilizes a \"Long/Short Equity\" strategy. They buy $100,000 of Stock A (expecting it to rise) and short sell $100,000 of Stock B (expecting it to fall). What is the fund's \"Net Exposure\"?",
    "opts": [
      "$0",
      "$100,000",
      "$200,000",
      "-$100,000"
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Net Exposure = Total Long Positions - Total Short Positions. Because the longs ($100k) and shorts ($100k) are perfectly balanced, the net exposure to the overall market moving up or down is $0 (making it an Equity Market Neutral trade).",
    "scenario": ""
  },
  {
    "num": 150,
    "ch": "Chapter 8",
    "q": "Using the scenario from Question 39, what is the fund's \"Gross Exposure\"?",
    "opts": [
      "$0",
      "$100,000",
      "$200,000",
      "-$100,000"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 8 Q150</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. $200,000</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Gross Exposure = |100,000| + |-100,000|</div><div class=\"calc-line\">= 200,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Gross Exposure = Absolute value of Longs + Absolute value of Shorts. It represents the total amount of capital at risk.</div></div>",
    "scenario": ""
  },
  {
    "num": 151,
    "ch": "Chapter 9",
    "q": "What are the two primary building blocks that typically make up a structured product?",
    "opts": [
      "A stock index and a commodity",
      "A funding instrument (like a zero-coupon bond) and one or more derivatives (like options)",
      "A mutual fund and a private equity investment",
      "A physical real estate asset and a mortgage loan"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Structured products are created by bundling a traditional funding instrument (to manage principal) with derivatives (to provide customised upside or downside participation).",
    "scenario": ""
  },
  {
    "num": 152,
    "ch": "Chapter 9",
    "q": "During the 2008 Global Financial Crisis, investors in certain structured notes suffered a total loss of their investment even though the note's issuer remained solvent. Which risk primarily caused this?",
    "opts": [
      "Foreign exchange risk",
      "Liquidity risk",
      "Credit risk of the Swap Counterparty",
      "Market risk of the underlying equity"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Many notes used a separate entity (like Lehman Brothers) as the Swap Counterparty to manage the derivatives. When the counterparty defaulted, the derivative component failed, causing massive losses even if the note issuer was safe.",
    "scenario": ""
  },
  {
    "num": 153,
    "ch": "Chapter 9",
    "q": "In a \"Zero Plus Option\" structured product strategy, what is the primary purpose of the zero-coupon bond component?",
    "opts": [
      "To provide enhanced monthly coupon payments.",
      "To ensure 100% Minimum Return of Principal at Maturity (MRPM).",
      "To increase the volatility of the product.",
      "To allow the investor to take physical delivery of the underlying asset."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A portion of the initial capital buys a zero-coupon bond that matures at par value, guaranteeing the principal (subject to issuer credit risk), while the remaining discount buys the option for upside participation.",
    "scenario": ""
  },
  {
    "num": 154,
    "ch": "Chapter 9",
    "q": "A \"Sharkfin\" structured note utilizes a reverse knock-out (up-and-out) option. Why is this specific type of option used instead of a standard vanilla call option?",
    "opts": [
      "It guarantees a 20% minimum return.",
      "It is significantly cheaper than a vanilla option, allowing the structure to be viable even in low-interest-rate environments.",
      "It removes the credit risk of the issuer.",
      "It pays out in a different currency."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A reverse knock-out option becomes worthless if the asset's price rises too much (hitting the barrier). Because of this capped upside risk for the issuer, the option premium is much cheaper.",
    "scenario": ""
  },
  {
    "num": 155,
    "ch": "Chapter 9",
    "q": "What does the \"Participation Rate\" in a structured product indicate?",
    "opts": [
      "The percentage of investors who bought the product.",
      "The percentage of the principal that is at risk of loss.",
      "The percentage increase in the product's return for every 1% upside performance of the underlying asset.",
      "The interest rate paid on the zero-coupon bond."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> A participation rate of 80% means that if the underlying index goes up by 10%, the structured product will yield an 8% return.",
    "scenario": ""
  },
  {
    "num": 156,
    "ch": "Chapter 9",
    "q": "An investor expects short-term interest rates to fall and wants to benefit from this view. Which structured product is most appropriate?",
    "opts": [
      "Inverse Floating Rate Note",
      "Range Accrual Note",
      "Callable Step-Up Note",
      "Dual Currency Investment"
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> An Inverse Floater pays a coupon that moves in the opposite direction of the reference rate (e.g., [Fixed Rate - (Leverage x SOFR)]). If SOFR falls, the coupon paid to the investor rises.",
    "scenario": ""
  },
  {
    "num": 157,
    "ch": "Chapter 9",
    "q": "In a Daily Range Accrual Note (DRAN), what happens if the reference index closes outside the predefined range for a specific observation day?",
    "opts": [
      "The entire note is automatically terminated and the principal is lost.",
      "The investor receives less or no interest for that specific day, but the principal is unaffected.",
      "The investor is forced to take physical delivery of the reference index.",
      "The coupon rate permanently steps up."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> DRAN accrues interest daily. The investor earns a coupon for the days the index stays within the boundary, and earns zero (or a lower rate) for the days it wanders outside. The principal is preserved.",
    "scenario": ""
  },
  {
    "num": 158,
    "ch": "Chapter 9",
    "q": "Which of the following best describes a Participation Note (P-Note)?",
    "opts": [
      "A note that pays a fixed 5% coupon regardless of market movements.",
      "A highly leveraged option that always settles in physical shares.",
      "A delta-one tracker note that provides 100% participation in a customised basket or an underlying asset that might otherwise be restricted to foreign investors.",
      "A deposit that protects against inflation."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> P-Notes are synthetic trackers often used to give investors direct access to restricted markets (like certain emerging market equities) or customized thematic baskets.",
    "scenario": ""
  },
  {
    "num": 159,
    "ch": "Chapter 9",
    "q": "For a Dual Currency Investment (DCI) where SGD is the base currency and USD is the alternate currency, what embedded option has the investor implicitly sold?",
    "opts": [
      "A call option on SGD",
      "A put option on the alternate currency (USD)",
      "A straddle on USD/SGD",
      "A knock-out option on SGD"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In exchange for an enhanced yield, the investor sells a put option, giving the bank the right to repay the principal in the alternate currency (USD) if the USD weakens below the strike price.",
    "scenario": ""
  },
  {
    "num": 160,
    "ch": "Chapter 9",
    "q": "Why does a \"Worst-of\" Basket Equity-Linked Note (WO-ELN) typically pay a higher yield compared to a standard single-stock ELN?",
    "opts": [
      "Because the basket provides perfect diversification that eliminates all risk.",
      "Because it is guaranteed by multiple governments.",
      "Because the investor is exposed to the downside risk of the worst-performing stock among multiple equities, representing a much higher probability of capital loss.",
      "Because it does not use options."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Adding more stocks to a \"worst-of\" structure increases the risk that at least one of them will perform poorly, so investors demand a higher yield to compensate for this elevated risk.",
    "scenario": ""
  },
  {
    "num": 161,
    "ch": "Chapter 9",
    "q": "What is the option strategy that is used to construct an Equity Accumulator? (Official Q46)",
    "opts": [
      "Sell call option + Sell put option",
      "Sell call option + Buy put option",
      "Buy call option + Sell put option",
      "Buy call option + Buy put option"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> An accumulator is economically built by buying a call option (to accumulate shares when the price rises) and selling a put option (obligating the investor to buy double the shares if the price falls).",
    "scenario": ""
  },
  {
    "num": 162,
    "ch": "Chapter 9",
    "q": "What would be the APPROPRIATE investment view to invest in an Accumulator? (Official Q47)",
    "opts": [
      "Very bullish",
      "Mildly bullish",
      "Bearish",
      "No investment view is required since an accumulator is a market neutral product"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Accumulators suit a mildly bullish view. If the market is very bullish, the price hits the knock-out barrier and the contract terminates early, capping profits.",
    "scenario": ""
  },
  {
    "num": 163,
    "ch": "Chapter 9",
    "q": "In the worst case, assuming the price of the underlying remains below the strike price throughout the product tenor, what is the MAXIMUM amount that Mr. See will need to pay to take delivery of the underlying? (Official Q48) (Given: Accumulation days = 238; Strike Price = EUR 7.38; Below strike accumulation = 200 shares per day).",
    "opts": [
      "EUR 175,644.00",
      "EUR 195,160.00",
      "EUR 351,288.00",
      "EUR 390,320.00"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 9 Q163</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. EUR 351,288.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum payment</div><div class=\"calc-line\">= Accumulation Days × Shares per day × Strike price</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum payment</div><div class=\"calc-line\">= 238 × 200 × 7.38</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum payment</div><div class=\"calc-line\">= EUR 351,288.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The worst-case assumes the investor accumulates the maximum share quantity every single day.</div></div>",
    "scenario": ""
  },
  {
    "num": 164,
    "ch": "Chapter 9",
    "q": "Mr. Tang invested in a GBP-denominated Dual Currency Investment (DCI) that may result in delivery of USD at maturity. What is Mr. Tang's investment objective on USD? (Official Q49)",
    "opts": [
      "He does not want to buy USD.",
      "He does not mind buying USD.",
      "He must buy USD in the near future to meet a specific cashflow need.",
      "He expects USD to depreciate substantially."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A DCI investor must be comfortable receiving the alternate currency (USD). However, they cannot rely on receiving it (like in 'c'), because if the USD strengthens, the bank will just return GBP.",
    "scenario": ""
  },
  {
    "num": 165,
    "ch": "Chapter 9",
    "q": "(Referencing Official Q50 data): A 6-month Worst-of ELN on Stocks A, B, and C has a barrier price at 110% of initial price. Initial prices: A=$20, B=$100, C=$50. In Month 4, the prices are A=$24, B=$120, C=$56. If the ELN terminates early when all stocks are above the barrier, and pays 1% per month held, what is the outcome for a $1M investment?",
    "opts": [
      "Early termination in Month 3 with $30,000 coupon",
      "Early termination in Month 3 with $60,000 coupon",
      "Early termination in Month 4 with $40,000 coupon",
      "Early termination in Month 4 with $60,000 coupon"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 9 Q165</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. Early termination in Month 4 with $40,000 coupon</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Holding period</div><div class=\"calc-line\">= 4 months. Coupon</div><div class=\"calc-line\">= 1,000,000 × 1% × 4</div><div class=\"calc-line\">= 40,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The barrier levels are A=$22, B=$110, C=$55. Month 4 is the first observation date when all three stocks exceed their respective barrier levels.</div></div>",
    "scenario": ""
  },
  {
    "num": 166,
    "ch": "Chapter 9",
    "q": "(Referencing Official Q51 data): Assuming the same 6-month ELN is NOT early terminated. The strike price is 80% of initial. At maturity, prices are A=$16, B=$75, C=$35. What is the outcome for the $1M investment?",
    "opts": [
      "Receives 62,500 shares of stock A",
      "Receives 12,500 shares of stock B",
      "Receives 25,000 shares of stock C",
      "Receives cash of $1,060,000"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 9 Q166</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. Receives 25,000 shares of stock C</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Performance: A</div><div class=\"calc-line\">= 16 ÷ 20 (80%); B</div><div class=\"calc-line\">= 75 ÷ 100 (75%); C</div><div class=\"calc-line\">= 35 ÷ 50 (70%). Worst Performer</div><div class=\"calc-line\">= Stock C. Strike Price for C</div><div class=\"calc-line\">= 80% of 50</div><div class=\"calc-line\">= 40.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Shares delivered</div><div class=\"calc-line\">= 1,000,000 ÷ 40</div><div class=\"calc-line\">= 25,000 shares of Stock C.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> </div></div>",
    "scenario": ""
  },
  {
    "num": 167,
    "ch": "Chapter 9",
    "q": "If the 3 underlying stocks in a Worst-of Basket ELN are replaced with another 3 stocks that have a LOWER correlation with each other, how would the pricing of the ELN be affected? (Official Q52)",
    "opts": [
      "Coupon could be higher, and Strike Price (as % of initial) could be lower.",
      "Coupon could be lower, and Strike Price could be higher.",
      "Coupon could be lower, and Strike Price could be lower.",
      "Coupon could be higher, and Strike Price could be higher."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Lower correlation increases the risk that at least one stock will crash independently of the others (worst-of risk). To compensate for this higher risk, the issuer can offer a higher coupon or a lower, safer strike price.",
    "scenario": ""
  },
  {
    "num": 168,
    "ch": "Chapter 9",
    "q": "An investor buys a 1-year Equity-Linked Note (ELN) linked to Stock XYZ. The initial price is $12 and the strike price is $10.00. At maturity, Stock XYZ is trading at $9.00. Assuming physical settlement, what will the investor receive?",
    "opts": [
      "100% of the principal in cash.",
      "Delivery of the underlying shares of Stock XYZ, calculated at the $10.00 strike price.",
      "Delivery of the underlying shares of Stock XYZ, calculated at the $12.00 initial price.",
      "A cash payout of the difference between $10 and $9."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Because the final price ($9) is below the strike price ($10), the embedded put option is exercised against the investor, forcing them to buy the shares at the $10 strike price.",
    "scenario": ""
  },
  {
    "num": 169,
    "ch": "Chapter 9",
    "q": "What is a key disadvantage of a Callable Step-up Note for the investor?",
    "opts": [
      "It has unlimited downside risk.",
      "It is heavily exposed to foreign exchange risk.",
      "The issuer will likely call the note before the coupon steps up to higher rates if prevailing market interest rates remain low.",
      "It does not guarantee the return of principal at maturity."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> If market rates are low, the issuer will just call the note and refinance cheaply, meaning the investor rarely gets to enjoy the promised high \"step-up\" rates in the later years.",
    "scenario": ""
  },
  {
    "num": 170,
    "ch": "Chapter 9",
    "q": "Which of the following statement is TRUE if a Worst-of Basket ELN uses a basket of highly uncorrelated stocks (Basket 2) instead of highly correlated stocks (Basket 1)? (Official Q53)",
    "opts": [
      "The WO-ELN using Basket 2 will need a higher strike price % than Basket 1 for the same yield.",
      "The WO-ELN using Basket 2 will offer a higher yield for the same strike price % and tenor.",
      "The WO-ELN using Basket 2 will have a lower probability of being exercised on maturity.",
      "The WO-ELN using Basket 2 will be less diversified than Basket 1."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A lower-correlation basket is riskier in a \"worst-of\" structure, so it typically offers a higher yield for the same strike and tenor to compensate the investor.",
    "scenario": ""
  },
  {
    "num": 171,
    "ch": "Chapter 10",
    "q": "Which of the following is NOT a typical purpose for high net worth individuals to obtain a credit facility from a private bank? (Official Q54)",
    "opts": [
      "To provide liquidity against investments.",
      "To provide leveraged returns on investments.",
      "To broaden the range of investment opportunities.",
      "To provide working capital for their business."
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Private-bank credit facilities are generally for personal liquidity and investment financing. Corporate or business working capital is handled by the commercial/corporate banking divisions.",
    "scenario": ""
  },
  {
    "num": 172,
    "ch": "Chapter 10",
    "q": "In the context of the \"5Cs of Credit,\" what does \"Capacity\" refer to?",
    "opts": [
      "The borrower's willingness and commitment to repay the loan.",
      "The borrower's net worth and accumulated wealth.",
      "The borrower's ability to service the loan through their income and cash flows.",
      "The macroeconomic environment."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> \"Capacity\" evaluates whether the borrower has sufficient cash flow or income to comfortably meet the periodic interest and principal repayment obligations.",
    "scenario": ""
  },
  {
    "num": 173,
    "ch": "Chapter 10",
    "q": "Which of the following is considered \"Capital\" in the 5Cs of credit?",
    "opts": [
      "The borrower's reputation and credit history.",
      "The borrower's net worth and accumulated wealth.",
      "The physical real estate pledged for the loan.",
      "The interest rate of the loan."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> \"Capital\" refers to the borrower's overall financial strength and net worth, indicating their ability to absorb financial shocks without defaulting.",
    "scenario": ""
  },
  {
    "num": 174,
    "ch": "Chapter 10",
    "q": "Which of the following factors typically REDUCES the Loanable Value (LV) of a bond offered as collateral?",
    "opts": [
      "Higher credit rating and short tenor.",
      "Developed market currency and high trading liquidity.",
      "Lower credit rating, longer tenor, and being denominated in an emerging market currency.",
      "The bond being highly recommended by the private bank."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Riskier assets (junk bonds, long duration, illiquid or emerging market assets) are subject to higher price volatility, leading the bank to assign a lower Loanable Value to protect itself against sudden drops in collateral value.",
    "scenario": ""
  },
  {
    "num": 175,
    "ch": "Chapter 10",
    "q": "Mr. Zenith has a loan facility of SGD 3 million. He currently has an outstanding loan of SGD 2.5 million. His portfolio's market value is SGD 4,332,000, and its total Collateral Value is SGD 3,240,400. How much more loan can Mr. Zenith draw down? (Official Q55)",
    "opts": [
      "SGD 500,000.00",
      "SGD 540,400.00",
      "SGD 740,400.00",
      "SGD 1,832,000.00"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 10 Q175</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. SGD 500,000.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Facility Headroom</div><div class=\"calc-line\">= Facility Limit - Outstanding Loan</div><div class=\"calc-line\">= 3,000,000 - 2,500,000</div><div class=\"calc-line\">= SGD 500,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Collateral Headroom</div><div class=\"calc-line\">= Collateral Value - Outstanding Loan</div><div class=\"calc-line\">= 3,240,400 - 2,500,000</div><div class=\"calc-line\">= SGD 740,400. Binding cap</div><div class=\"calc-line\">= SGD 500,000.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The maximum drawdown is the lower of the Facility Headroom or the Collateral Headroom.</div></div>",
    "scenario": ""
  },
  {
    "num": 176,
    "ch": "Chapter 10",
    "q": "What are the possible reasons for Bond B to have a lower Loanable Value (LV) than Bond A? (Official Q56)",
    "opts": [
      "Bond B has a lower credit rating than Bond A.",
      "Bond B has a longer tenor than Bond A.",
      "Bond B is denominated in an emerging currency while Bond A is in a major currency.",
      "All of the above."
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Credit rating, tenor, and currency risk all contribute to the volatility and risk profile of the bond, directly reducing its loanable value.",
    "scenario": ""
  },
  {
    "num": 177,
    "ch": "Chapter 10",
    "q": "What is the definition of \"Collateral Headroom\"?",
    "opts": [
      "The maximum amount the bank is willing to lend.",
      "The difference between the portfolio's total Market Value and the Outstanding Loan.",
      "The difference between the portfolio's Collateral Value and the Outstanding Loan Amount.",
      "The maintenance margin limit."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Collateral headroom is the excess borrowing capacity generated by the pledged assets, calculated strictly using the discounted Collateral Value (not the full market value).",
    "scenario": ""
  },
  {
    "num": 178,
    "ch": "Chapter 10",
    "q": "If an investor uses leverage to invest, how does it affect potential returns and losses?",
    "opts": [
      "It magnifies potential profits but reduces potential losses.",
      "It reduces both potential profits and potential losses.",
      "It magnifies both potential profits and potential losses.",
      "It has no effect on absolute returns."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Leverage acts as a multiplier. By using borrowed money, a small percentage move in the asset's price results in a much larger percentage move in the investor's actual equity, multiplying both gains and losses.",
    "scenario": ""
  },
  {
    "num": 179,
    "ch": "Chapter 10",
    "q": "The market value of Bond A (in Mr. Zenith's portfolio) falls heavily, and the bank revises its LV to 0%. The portfolio's new Market Value is SGD 3,652,000, its new Collateral Value is SGD 2,456,400, and the Loan Exposure is SGD 2,500,000. What is the Collateral Erosion Ratio? (Official Q57)",
    "opts": [
      "1.74%",
      "2.32%",
      "3.65%",
      "3.78%"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 10 Q179</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 3.65%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">(Loan Exposure - Collateral Value) ÷ (Market Value - Collateral Value) Ratio</div><div class=\"calc-line\">= (2,500,000 - 2,456,400) ÷ (3,652,000 - 2,456,400) Ratio</div><div class=\"calc-line\">= 43,600 ÷ 1,195,600</div><div class=\"calc-line\">= 0.03646</div><div class=\"calc-line\">= 3.65%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The ratio measures how much of the client's non-collateralised equity cushion has been eroded.</div></div>",
    "scenario": ""
  },
  {
    "num": 180,
    "ch": "Chapter 10",
    "q": "Mr. Ong trades FX based on a cash margin of USD 1 million. He is Long EUR 5 million against USD at 1.1400. Based on a current rate of 1.0500, what is his margin position? (Official Q58)",
    "opts": [
      "9.65%",
      "10.38%",
      "11.00%",
      "17.65%"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 10 Q180</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 9.65%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Initial value</div><div class=\"calc-line\">= EUR 5,000,000 × 1.1400</div><div class=\"calc-line\">= USD 5,700,000. Current value</div><div class=\"calc-line\">= EUR 5,000,000 × 1.0500</div><div class=\"calc-line\">= USD 5,250,000. Unrealised Loss</div><div class=\"calc-line\">= 5,700,000 - 5,250,000</div><div class=\"calc-line\">= USD 450,000. Remaining Margin</div><div class=\"calc-line\">= 1,000,000 - 450,000</div><div class=\"calc-line\">= USD 550,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Margin Position</div><div class=\"calc-line\">= 550,000 ÷ 5,700,000</div><div class=\"calc-line\">= 0.09649</div><div class=\"calc-line\">= 9.65%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Margin is calculated using the remaining cash margin divided by the original contract value.</div></div>",
    "scenario": ""
  },
  {
    "num": 181,
    "ch": "Chapter 10",
    "q": "The bank's Maintenance Margin is 5%. Using Mr. Ong's initial position (Long EUR 5M at 1.1400, Initial cash = USD 1M), what EUR/USD FX rate will trigger a margin call? (Official Q59)",
    "opts": [
      "1.0400",
      "1.0130",
      "0.9970",
      "0.9742"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 10 Q181</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 0.9970</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Required remaining margin</div><div class=\"calc-line\">= 5% of USD 5,700,000</div><div class=\"calc-line\">= USD 285,000. Maximum allowable loss</div><div class=\"calc-line\">= USD 1,000,000 - 285,000</div><div class=\"calc-line\">= USD 715,000. Position value at margin call</div><div class=\"calc-line\">= USD 5,700,000 - 715,000</div><div class=\"calc-line\">= USD 4,985,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Trigger rate</div><div class=\"calc-line\">= USD 4,985,000 ÷ EUR 5,000,000</div><div class=\"calc-line\">= 0.9970.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> A margin call hits when the remaining margin falls exactly to the 5% maintenance threshold.</div></div>",
    "scenario": ""
  },
  {
    "num": 182,
    "ch": "Chapter 10",
    "q": "Mr. Ong closes his EUR/USD position with a realised loss of USD 420,000, leaving a cash margin of USD 580,000. The Initial Margin requirement is 8%. What is the MAXIMUM new AUD/USD position he can open at a spot rate of 0.8200? (Official Q60)",
    "opts": [
      "AUD 5,945,000",
      "AUD 7,250,000",
      "AUD 8,841,463",
      "AUD 11,600,000"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 10 Q182</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. AUD 8,841,463</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Max USD notional</div><div class=\"calc-line\">= Remaining Cash ÷ Initial Margin % Max USD notional</div><div class=\"calc-line\">= USD 580,000 ÷ 0.08</div><div class=\"calc-line\">= USD 7,250,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Max AUD position</div><div class=\"calc-line\">= USD 7,250,000 ÷ 0.8200</div><div class=\"calc-line\">= AUD 8,841,463.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The max position relies on the remaining cash divided by the required initial margin percentage.</div></div>",
    "scenario": ""
  },
  {
    "num": 183,
    "ch": "Chapter 10",
    "q": "What is a \"Foreign Exchange Carry Trade\"?",
    "opts": [
      "Transporting physical foreign currency across borders.",
      "Borrowing in a low-yielding currency to invest in a higher-yielding currency to capture the interest rate differential.",
      "Hedging a foreign stock portfolio with put options.",
      "Exchanging fixed interest payments for floating interest payments."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A carry trade exploits the difference in interest rates between two countries. The risk is that if the higher-yielding currency rapidly depreciates against the borrowed currency, the capital loss will wipe out the interest gains.",
    "scenario": ""
  },
  {
    "num": 184,
    "ch": "Chapter 10",
    "q": "A \"margin call\" in margin financing occurs when:",
    "opts": [
      "The account's margin level falls below the required maintenance margin level.",
      "The account's margin level falls below the initial margin level but is above the maintenance margin.",
      "The loan is fully paid off.",
      "The stock market closes for the day."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> When daily mark-to-market losses erode the account's equity below the minimum maintenance threshold, the broker demands additional funds (a margin call) to restore the account to the initial margin level.",
    "scenario": ""
  },
  {
    "num": 185,
    "ch": "Chapter 10",
    "q": "In collateralised lending, what action might a private bank take if a client fails to meet a margin call during a collateral shortfall?",
    "opts": [
      "The bank will forgive the loan.",
      "The bank will issue a new, unsecured loan to cover the difference.",
      "The bank will force-sell or liquidate the client's pledged collateral to restore the required margin level.",
      "The bank will increase the loanable value of the assets."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> To protect itself from losses, the bank has the legal right to liquidate the client's pledged assets without the client's consent if a margin call is not met in time.",
    "scenario": ""
  },
  {
    "num": 186,
    "ch": "Chapter 10",
    "q": "In margin trading, what is the \"Close-out Margin\"?",
    "opts": [
      "The initial deposit required to open a trade.",
      "The point at which the bank issues a warning letter.",
      "The critical margin level at which the bank will automatically force-close the investor's positions to prevent the account from going into a negative balance.",
      "The profit margin taken by the broker."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> If the market moves so fast that the maintenance margin is breached and the equity drops to the close-out margin level, the bank will immediately liquidate the position to prevent systemic losses.",
    "scenario": ""
  },
  {
    "num": 187,
    "ch": "Chapter 10",
    "q": "How does \"interest rate risk\" specifically impact leveraged investments funded by a floating rate loan?",
    "opts": [
      "It has no impact because the loan amount is fixed.",
      "If interest rates rise, the cost of borrowing increases, which can quickly erode the investment's net return and turn a profitable trade into a loss.",
      "Rising interest rates automatically increase the value of the collateral.",
      "Floating rate loans are immune to central bank policy changes."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> When investing with leverage, the investor must earn a return higher than the borrowing cost. If borrowing costs spike due to rising floating rates, the margin of profit shrinks or disappears entirely.",
    "scenario": ""
  },
  {
    "num": 188,
    "ch": "Chapter 10",
    "q": "For a private banking client pledging a portfolio for a credit facility, which of the following assets would typically be assigned the HIGHEST Loanable Value (LV)?",
    "opts": [
      "Emerging market equities.",
      "Speculative grade (junk) corporate bonds.",
      "Cash deposits or short-term developed market government bonds.",
      "Illiquid private equity funds."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Because cash and short-term Treasuries are highly liquid and carry virtually no price volatility or default risk, banks are willing to lend up to 90%-100% against their value.",
    "scenario": ""
  },
  {
    "num": 189,
    "ch": "Chapter 10",
    "q": "If an investor pledges a portfolio worth $1,000,000 and the bank assigns an overall Loanable Value (LV) of 70%, what is the absolute maximum the investor can borrow?",
    "opts": [
      "$300,000",
      "$700,000",
      "$1,000,000",
      "$1,700,000"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The Loanable Value (or Collateral Value) dictates the maximum credit line. 70% of $1,000,000 is $700,000.",
    "scenario": ""
  },
  {
    "num": 190,
    "ch": "Chapter 10",
    "q": "In the 5Cs of Credit, what does \"Conditions\" refer to?",
    "opts": [
      "The physical condition of the property being pledged.",
      "The macroeconomic environment, industry trends, and the intended purpose of the loan.",
      "The terms and conditions written in the loan contract.",
      "The borrower's physical health condition."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> \"Conditions\" evaluates external factors outside the borrower's direct control, such as economic recessions, interest rate trends, or specific industry headwinds that could affect their ability to repay.",
    "scenario": ""
  },
  {
    "num": 191,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "Which of the following is true about \"Preference Shares\" in relation to bankruptcy liquidation?",
    "opts": [
      "They have the same priority as ordinary shareholders.",
      "They have priority over ordinary shareholders but are subordinate to bondholders.",
      "They have absolute priority over all creditors, including bondholders.",
      "They are converted into ordinary shares automatically upon bankruptcy."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Preference shareholders are senior to ordinary shareholders but remain junior to all debt holders in the capital structure."
  },
  {
    "num": 192,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "Company XYZ has a P/S (Price-to-Sales) ratio of 2.0x. If the company's total sales are $100 million and there are 10 million shares outstanding, what is the share price?",
    "opts": [
      "$10",
      "$20",
      "$40",
      "$200"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Sales per share = $100,000,000 / 10,000,000 = $10. Share price = $10 x 2.0 = $20."
  },
  {
    "num": 193,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "An investor observes that the PEG ratio of a stock is 0.5x. What does this generally imply?",
    "opts": [
      "The stock is overvalued.",
      "The stock is potentially undervalued relative to its growth rate.",
      "The stock has no growth prospects.",
      "The company has no earnings."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A PEG ratio below 1.0 is often interpreted as a signal that a stock may be undervalued relative to its growth rate."
  },
  {
    "num": 194,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "What is the \"Ex-Dividend Date\"?",
    "opts": [
      "The date the dividend is paid into the investor's account.",
      "The date the company board announces the dividend.",
      "The date on or after which a share trades without the right to the next declared dividend.",
      "The date shareholders must vote on the dividend."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> If an investor buys on or after the ex-dividend date, the investor will not receive the upcoming dividend."
  },
  {
    "num": 195,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "A \"Stop-Loss Order\" is primarily used by investors to:",
    "opts": [
      "Guarantee a specific profit on a stock.",
      "Limit the potential loss on an existing position by triggering a market sell order if the price falls to a specific level.",
      "Buy a stock automatically when it reaches a certain high price.",
      "Increase the dividend yield of a stock."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A stop-loss order is a risk management tool that triggers a sale if the stock falls to the stop price."
  },
  {
    "num": 196,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "Using the Capital Asset Pricing Model (CAPM), what is the beta of a stock that has an expected return of 12%, given a risk-free rate of 4% and a market return of 12%?",
    "opts": [
      "0.5",
      "1.0",
      "1.5",
      "2.0"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> 12% = 4% + beta x (12% - 4%). Therefore 8% = beta x 8%, so beta = 1.0."
  },
  {
    "num": 197,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "Which of the following is a primary characteristic of a \"Growth Stock\"?",
    "opts": [
      "High dividend yield and low P/E ratio.",
      "Expected to grow at an above-average rate compared to the market, often reinvesting earnings rather than paying dividends.",
      "Very low volatility and stable, predictable share price movements.",
      "Solely dependent on government regulation."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Growth stocks usually reinvest earnings to expand and are valued for expected future growth rather than high dividends."
  },
  {
    "num": 198,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "If Company ABC has an ROE (Return on Equity) of 15% and a Dividend Payout Ratio of 40%, what is the company's Sustainable Growth Rate?",
    "opts": [
      "6%",
      "9%",
      "15%",
      "25%"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Sustainable growth rate = ROE x (1 - payout ratio) = 15% x 60% = 9%."
  },
  {
    "num": 199,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "A \"Market Order\" to buy 1,000 shares of stock is executed at:",
    "opts": [
      "The lowest possible price specified by the investor.",
      "The best available current market price immediately.",
      "The opening price of the next trading day.",
      "The average price of the last 30 days."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A market order prioritises immediate execution at the best current price available."
  },
  {
    "num": 200,
    "ch": "Chapter 4",
    "scenario": "",
    "q": "What is \"Cumulative Voting\" in the context of ordinary shares?",
    "opts": [
      "Shareholders can cast all their votes for a single board candidate.",
      "Shareholders can only vote for one candidate per board seat.",
      "Only the largest shareholder gets to vote.",
      "Votes are cast based on the number of years the shares were held."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Cumulative voting lets shareholders concentrate their votes on one candidate, improving minority shareholder representation."
  }
];

  var practiceQuizData = [
  {
    "num": 1,
    "ch": "Chapter 1",
    "q": "Singapore faces persistent imported inflation while domestic growth remains resilient. Which policy response is most consistent with MAS's exchange-rate-centred monetary framework?",
    "opts": [
      "Cut domestic policy interest rates directly to reduce imported inflation.",
      "Allow a faster pace of appreciation of the S$NEER policy band.",
      "Fix SGD interest rates above US interest rates regardless of capital flows.",
      "Weaken the SGD through a one-off lower re-centring of the S$NEER band."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A stronger SGD helps offset imported inflation, and MAS operates primarily through the S$NEER framework rather than a domestic policy-rate target.",
    "scenario": ""
  },
  {
    "num": 2,
    "ch": "Chapter 1",
    "q": "Country X maintains free capital mobility and tightly pegs its currency to the US dollar. It now tries to set domestic interest rates well below US rates for an extended period. What is the most likely macro-financial pressure?",
    "opts": [
      "Capital inflows strengthen the peg automatically.",
      "Capital outflows create pressure on the currency peg.",
      "The country gains full monetary independence without trade-offs.",
      "Its exchange rate and domestic rates become entirely unrelated."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Under the Impossible Trinity, free capital mobility plus a managed exchange rate limits independent interest-rate policy.",
    "scenario": ""
  },
  {
    "num": 3,
    "ch": "Chapter 1",
    "q": "An economy has weak GDP growth and rising unemployment, but new orders, housing starts, and business sentiment have improved for three consecutive months. Which interpretation is most appropriate?",
    "opts": [
      "Lagging indicators confirm that inflation has already accelerated.",
      "Leading indicators may be signalling an upcoming economic recovery.",
      "Coincident indicators prove that the economy is already overheating.",
      "No inference can be drawn because only GDP matters."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> New orders, housing starts, and sentiment indicators are leading indicators that can signal a turn before lagging indicators confirm it.",
    "scenario": ""
  },
  {
    "num": 4,
    "ch": "Chapter 1",
    "q": "A central bank unexpectedly signals that policy rates may remain higher for longer. Which asset- pricing effect is generally most immediate, all else equal?",
    "opts": [
      "Existing bond prices tend to fall as yields reprice upward.",
      "Existing bond prices tend to rise because coupons are fixed.",
      "Equity valuations must rise because discount rates increase.",
      "Currency markets never react to interest-rate expectations."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Higher expected discount rates usually push bond yields higher and existing bond prices lower.",
    "scenario": ""
  },
  {
    "num": 5,
    "ch": "Chapter 1",
    "q": "After reading multiple social-media posts about a 'once-in-a-generation' commodity rally, a client buys the commodity without checking supply-demand fundamentals and says, 'I do not want to be the only one left out.' Which behavioural tendency is most clearly shown?",
    "opts": [
      "Loss aversion.",
      "Herd instinct.",
      "Anchoring to book value.",
      "Mean-variance optimisation."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The decision is driven by following the crowd and fear of missing out rather than independent analysis.",
    "scenario": ""
  },
  {
    "num": 6,
    "ch": "Chapter 1",
    "q": "A client previously made two profitable technology-stock investments and now concludes that he can reliably identify every future technology winner. He concentrates 70% of his portfolio in the sector. What bias is most evident?",
    "opts": [
      "Overconfidence bias.",
      "Diversification benefit.",
      "Liquidity preference.",
      "Duration matching."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Past success is causing the client to overestimate his forecasting ability and take concentrated exposure.",
    "scenario": ""
  },
  {
    "num": 7,
    "ch": "Chapter 2",
    "q": "Which activity belongs most directly to the planning stage of the portfolio management process?",
    "opts": [
      "Rebalancing the portfolio after market movements.",
      "Clarifying the client's objectives, constraints, and risk tolerance.",
      "Calculating realised attribution after year-end.",
      "Selecting an individual stock solely on tactical momentum."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The planning stage starts by establishing the investor's objectives, constraints, and risk profile.",
    "scenario": ""
  },
  {
    "num": 8,
    "ch": "Chapter 2",
    "q": "Using the case study, what is Ms Priya's portfolio expected return?",
    "opts": [
      "5.95%.",
      "6.75%.",
      "6.95%.",
      "7.15%."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q8. Portfolio Expected Return</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 6.75%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Portfolio expected return</div><div class=\"calc-line\">= Sum of (Portfolio weight × Expected return).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= (45% × 11%) + (35% × 4%) + (20% × 2%).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 4.95% + 1.40% + 0.40%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= 6.75%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Expected portfolio return is the weighted average of sleeve returns.</div></div>",
    "scenario": "Ms Priya allocates a new portfolio across three sleeves. Equity Fund E has a 45% weight and expected return of 11%; Bond Fund B has a 35% weight and expected return of 4%; Cash Fund C has a 20% weight and expected return of 2%."
  },
  {
    "num": 9,
    "ch": "Chapter 2",
    "q": "A stock is bought at SGD24.00, pays a dividend of SGD0.90 during the year, and is sold at SGD26.40. What is the investor's total return?",
    "opts": [
      "10.00%.",
      "11.25%.",
      "13.75%.",
      "15.00%."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q9. Total Stock Return</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 13.75%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Total return</div><div class=\"calc-line\">= (Ending price − Beginning price + Dividend) ÷ Beginning price.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= (26.40 − 24.00 + 0.90) ÷ 24.00.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 3.30 ÷ 24.00.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= 13.75%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Total return includes both price appreciation and dividend income.</div></div>",
    "scenario": ""
  },
  {
    "num": 10,
    "ch": "Chapter 2",
    "q": "Using the case study, what is the benchmark portfolio return?",
    "opts": [
      "7.80%.",
      "8.30%.",
      "8.55%.",
      "9.25%."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q10. Benchmark Portfolio Return</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 8.30%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Benchmark return</div><div class=\"calc-line\">= Sum of (Benchmark weight × Benchmark return).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= (5% × 1%) + (45% × 5%) + (50% × 12%).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 0.05% + 2.25% + 6.00%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= 8.30%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The benchmark return is the weighted average of the benchmark asset-class returns.</div></div>",
    "scenario": "A client's portfolio and benchmark are shown below. Portfolio: Cash 10% return 1%; Bonds 40% return 6%; Equities 50% return 14%. Benchmark: Cash 5% return 1%; Bonds 45% return 5%; Equities 50% return 12%."
  },
  {
    "num": 11,
    "ch": "Chapter 2",
    "q": "Using the same case study, what is the asset allocation effect?",
    "opts": [
      "-0.20%.",
      "+0.20%.",
      "+0.50%.",
      "+0.80%."
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q11. Asset Allocation Effect</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. -0.20%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Asset allocation effect</div><div class=\"calc-line\">= Sum of [(Portfolio weight − Benchmark weight) × Benchmark return].</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">(10% − 5%) × 1% = +0.05%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">(40% − 45%) × 5% = −0.25%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">(50% − 50%) × 12%</div><div class=\"calc-line\">= 0.00%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 5</div><div class=\"calc-working\"><div class=\"calc-line\">0.05% − 0.25% + 0.00% = −0.20%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Underweighting bonds that outperformed cash and keeping equities neutral slightly detracted from asset allocation.</div></div>",
    "scenario": "A client's portfolio and benchmark are shown below. Portfolio: Cash 10% return 1%; Bonds 40% return 6%; Equities 50% return 14%. Benchmark: Cash 5% return 1%; Bonds 45% return 5%; Equities 50% return 12%."
  },
  {
    "num": 12,
    "ch": "Chapter 2",
    "q": "Using the same case study, what is the security selection effect?",
    "opts": [
      "+0.40%.",
      "+0.85%.",
      "+1.40%.",
      "+1.80%."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q12. Security Selection Effect</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. +1.40%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Security selection effect</div><div class=\"calc-line\">= Sum of [Portfolio weight × (Portfolio return − Benchmark return)].</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">10% × (1% − 1%)</div><div class=\"calc-line\">= 0.00%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">40% × (6% − 5%) = +0.40%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">50% × (14% − 12%) = +1.00%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 5</div><div class=\"calc-working\"><div class=\"calc-line\">0.00% + 0.40% + 1.00% = +1.40%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Security selection adds value because bonds and equities both outperform their respective benchmarks.</div></div>",
    "scenario": "A client's portfolio and benchmark are shown below. Portfolio: Cash 10% return 1%; Bonds 40% return 6%; Equities 50% return 14%. Benchmark: Cash 5% return 1%; Bonds 45% return 5%; Equities 50% return 12%."
  },
  {
    "num": 13,
    "ch": "Chapter 2",
    "q": "A client contributes SGD500,000 to a fund at inception, SGD300,000 one year later, then receives SGD150,000 in Year 3 and SGD900,000 upon liquidation in Year 5. Which performance measure best reflects the investor's own experience with these timed cash flows?",
    "opts": [
      "Time-weighted return.",
      "Internal rate of return.",
      "Simple dividend yield.",
      "Portfolio beta."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> IRR, or dollar-weighted return, incorporates the size and timing of cash inflows and outflows.",
    "scenario": ""
  },
  {
    "num": 14,
    "ch": "Chapter 2",
    "q": "Two funds have the same expected return. Fund X has standard deviation of 8%; Fund Y has standard deviation of 14%. If all else is equal, which statement is most accurate?",
    "opts": [
      "Fund Y necessarily has a higher Sharpe Ratio.",
      "Fund X has lower total risk for the same expected return.",
      "Fund X must have higher beta.",
      "Standard deviation is irrelevant to portfolio risk."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Standard deviation measures total volatility; lower volatility for the same expected return indicates lower total risk.",
    "scenario": ""
  },
  {
    "num": 15,
    "ch": "Chapter 3",
    "q": "Using the case study, what hedge direction is most appropriate?",
    "opts": [
      "Sell USD forward against SGD.",
      "Buy USD forward against SGD.",
      "Sell SGD forward against USD only if the USD weakens.",
      "Take no action because forwards cannot hedge payables."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A future USD payable is hedged by buying USD forward against SGD.",
    "scenario": "A Singapore importer must pay USD1.5 million to a supplier in four months. The client worries that USD may strengthen against SGD before settlement. The current USD/SGD spot quote is 1.3420 / 1.3430, and four-month forward points are +70 / +75."
  },
  {
    "num": 16,
    "ch": "Chapter 3",
    "q": "Using the case study, what is the four-month USD/SGD forward ask rate?",
    "opts": [
      "1.3490.",
      "1.3495.",
      "1.3500.",
      "1.3505."
    ],
    "ans": 3,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q16. USD/SGD Forward Ask Rate</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> d. 1.3505</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Forward ask rate</div><div class=\"calc-line\">= Spot ask + Forward ask points.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 1.3430 + 0.0075.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 1.3505.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> To buy USD forward, the ask spot rate and ask forward points are used.</div></div>",
    "scenario": "A Singapore importer must pay USD1.5 million to a supplier in four months. The client worries that USD may strengthen against SGD before settlement. The current USD/SGD spot quote is 1.3420 / 1.3430, and four-month forward points are +70 / +75."
  },
  {
    "num": 17,
    "ch": "Chapter 3",
    "q": "Suppose the importer does not hedge. On payment date, USD/SGD rises from 1.3430 to 1.3720. What is the extra SGD cost of buying USD1.5 million?",
    "opts": [
      "SGD29,000.",
      "SGD39,500.",
      "SGD43,500.",
      "SGD58,000."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q17. Extra SGD Cost from USD Appreciation</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. SGD43,500</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Extra SGD cost</div><div class=\"calc-line\">= USD amount × (New rate − Original ask rate).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 1,500,000 × (1.3720 − 1.3430).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 1,500,000 × 0.0290.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD43,500.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> USD appreciation increases the SGD cost of the future payable.</div></div>",
    "scenario": "A Singapore importer must pay USD1.5 million to a supplier in four months. The client worries that USD may strengthen against SGD before settlement. The current USD/SGD spot quote is 1.3420 / 1.3430, and four-month forward points are +70 / +75."
  },
  {
    "num": 18,
    "ch": "Chapter 3",
    "q": "Which statement about a non-deliverable forward is most accurate?",
    "opts": [
      "It requires physical exchange of both currencies at maturity.",
      "It is typically cash-settled in a convertible currency based on a fixing rate.",
      "It eliminates all credit risk because no contract exists.",
      "It can only be used for freely deliverable G10 currencies."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> NDFs are commonly cash-settled using a fixing rate, especially for currencies that are not freely deliverable.",
    "scenario": ""
  },
  {
    "num": 19,
    "ch": "Chapter 4",
    "q": "A fixed-rate bond trades at 96.50. Which statement is most accurate?",
    "opts": [
      "It trades at a premium and its YTM is below its coupon rate.",
      "It trades at a discount and its YTM is above its coupon rate.",
      "It trades at par and its YTM equals its coupon rate.",
      "Its price gives no information about coupon-YTM relationship."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A fixed-rate bond below par generally has a YTM above its coupon rate.",
    "scenario": ""
  },
  {
    "num": 20,
    "ch": "Chapter 4",
    "q": "A 3-year bond has face value 100, annual coupon 4, and YTM 5%. What is its approximate price?",
    "opts": [
      "97.28.",
      "98.64.",
      "100.00.",
      "102.72."
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q20. Bond Price</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 97.28</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Face value</div><div class=\"calc-line\">= 100; Annual coupon</div><div class=\"calc-line\">= 4; YTM</div><div class=\"calc-line\">= 5%; Tenor</div><div class=\"calc-line\">= 3 years.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Bond price</div><div class=\"calc-line\">= 4 ÷ 1.05 + 4 ÷ 1.05² + 104 ÷ 1.05³.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 3.81 + 3.63 + 89.84.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= 97.28 approximately.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The coupon rate is below the YTM, so the bond trades below par.</div></div>",
    "scenario": ""
  },
  {
    "num": 21,
    "ch": "Chapter 4",
    "q": "A bond has modified duration of 5.2. If its yield falls by 0.30 percentage point, what is the approximate percentage price change?",
    "opts": [
      "-1.56%.",
      "+1.56%.",
      "+5.20%.",
      "+15.60%."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q21. Duration-Based Bond Price Change</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. +1.56%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Approximate price change = − Modified duration × Change in yield.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= −5.2 × (−0.0030).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= +0.0156 = +1.56%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Bond prices move inversely to yields; a yield decline implies a positive price change.</div></div>",
    "scenario": ""
  },
  {
    "num": 22,
    "ch": "Chapter 4",
    "q": "Which risk is particularly relevant to an investor in a high-coupon callable bond when market yields fall significantly?",
    "opts": [
      "Reinvestment risk due to a higher likelihood of early redemption.",
      "No price risk because callable bonds cannot be redeemed.",
      "Automatic conversion into common equity.",
      "Guaranteed coupon step-up until maturity."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Falling yields make it more attractive for issuers to call expensive debt, forcing investors to reinvest at lower rates.",
    "scenario": ""
  },
  {
    "num": 23,
    "ch": "Chapter 4",
    "q": "A money market instrument with face value SGD1,000,000 is purchased at SGD984,775 and matures in 90 days. Using a 360-day year and the discount-yield formula based on face value, what is the approximate yield?",
    "opts": [
      "4.06%.",
      "5.00%.",
      "6.09%.",
      "6.25%."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q23. Money Market Discount Yield</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 6.09%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Yield</div><div class=\"calc-line\">= (Face value − Purchase price) ÷ Face value × (360 ÷ Days to maturity).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= (1,000,000 − 984,775) ÷ 1,000,000 × (360 ÷ 90).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 15,225 ÷ 1,000,000 × 4.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= 6.09%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The formula uses discount over face value annualised on a 360-day basis.</div></div>",
    "scenario": ""
  },
  {
    "num": 24,
    "ch": "Chapter 5",
    "q": "A company declares a 1-for-5 bonus issue. Which statement is most accurate?",
    "opts": [
      "Existing shareholders receive one additional share for every five shares held.",
      "Existing shareholders must pay cash to keep their percentage ownership.",
      "The company repurchases one share for every five held.",
      "The company guarantees a higher market capitalisation immediately."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> A bonus issue distributes additional shares to existing shareholders without requiring subscription cash.",
    "scenario": ""
  },
  {
    "num": 25,
    "ch": "Chapter 5",
    "q": "A stock trades at SGD15.00. Forecast earnings per share for next year are SGD1.25. What is its forward P/E ratio?",
    "opts": [
      "10.0x.",
      "11.0x.",
      "12.0x.",
      "13.5x."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q25. Forward P/E Ratio</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 12.0x</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Forward P ÷ E</div><div class=\"calc-line\">= Share price ÷ Forecast EPS.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 15.00 ÷ 1.25.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 12.0×.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Forward P/E is share price divided by forecast EPS.</div></div>",
    "scenario": ""
  },
  {
    "num": 26,
    "ch": "Chapter 5",
    "q": "A company is expected to pay a dividend of SGD0.60 next year. Required cost of equity is 10%, and long-run dividend growth is 4%. Using a constant-growth dividend discount model, what is the estimated share value?",
    "opts": [
      "SGD6.00.",
      "SGD8.00.",
      "SGD10.00.",
      "SGD15.00."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q26. Constant-Growth Dividend Discount Model</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. SGD10.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Share value</div><div class=\"calc-line\">= D₁ ÷ (r − g).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 0.60 ÷ (0.10 − 0.04).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 0.60 ÷ 0.06.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD10.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The constant-growth DDM values the stock as next dividend divided by required return less growth.</div></div>",
    "scenario": ""
  },
  {
    "num": 27,
    "ch": "Chapter 6",
    "q": "An investor submits a subscription order for an open-end fund before the dealing cut-off. The price is based on the NAV calculated after the order is accepted. What is this mechanism called?",
    "opts": [
      "Backward pricing.",
      "Forward pricing.",
      "Exchange auction pricing.",
      "Premium pricing."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Forward pricing means the applicable NAV is determined after the order is placed.",
    "scenario": ""
  },
  {
    "num": 28,
    "ch": "Chapter 6",
    "q": "A fund has total assets of SGD840 million, liabilities of SGD24 million, and 160 million units outstanding. What is the NAV per unit?",
    "opts": [
      "SGD4.80.",
      "SGD5.00.",
      "SGD5.10.",
      "SGD5.25."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q28. Fund NAV per Unit</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. SGD5.10</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">NAV per unit</div><div class=\"calc-line\">= (Assets − Liabilities) ÷ Units outstanding.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= (840m − 24m) ÷ 160m.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 816m ÷ 160m.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD5.10.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> NAV per unit equals net assets divided by units outstanding.</div></div>",
    "scenario": ""
  },
  {
    "num": 29,
    "ch": "Chapter 6",
    "q": "Which statement about exchange-traded funds is most accurate?",
    "opts": [
      "ETFs can only be subscribed and redeemed once a quarter.",
      "ETFs generally trade on exchanges during market hours.",
      "ETFs always outperform active funds.",
      "ETFs cannot hold fixed income or commodity exposure."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> ETFs are exchange-traded vehicles that can be bought and sold intraday, subject to market liquidity.",
    "scenario": ""
  },
  {
    "num": 30,
    "ch": "Chapter 6",
    "q": "A fund earned gross portfolio return of 8.2% during the year. Its annual operating expense ratio is 1.3%. Ignoring other effects, what is the approximate net return after expenses?",
    "opts": [
      "6.9%.",
      "7.1%.",
      "8.2%.",
      "9.5%."
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q30. Net Fund Return After Expenses</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 6.9%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Approximate net return</div><div class=\"calc-line\">= Gross return − Expense ratio.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 8.2% − 1.3%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 6.9%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Fund expenses reduce gross investment performance to arrive at an approximate net return.</div></div>",
    "scenario": ""
  },
  {
    "num": 31,
    "ch": "Chapter 6",
    "q": "A client wants exposure to a diversified basket of global investment-grade bonds but does not want to analyse individual issuers or build a maturity ladder personally. Which solution most directly fits the stated need?",
    "opts": [
      "A single perpetual corporate bond.",
      "A diversified bond fund.",
      "An equity-linked note.",
      "A leveraged FX position."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A bond fund offers pooled diversified bond exposure with professional portfolio management.",
    "scenario": ""
  },
  {
    "num": 32,
    "ch": "Chapter 7",
    "q": "A rental property produces gross annual rent of SGD72,000 and was purchased for SGD1.6 million. What is the gross rental yield?",
    "opts": [
      "3.50%.",
      "4.00%.",
      "4.50%.",
      "5.25%."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q32. Gross Rental Yield</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 4.50%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Gross rental yield</div><div class=\"calc-line\">= Gross annual rent ÷ Property price.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 72,000 ÷ 1,600,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 4.50%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Gross rental yield equals annual gross rent divided by property purchase price.</div></div>",
    "scenario": ""
  },
  {
    "num": 33,
    "ch": "Chapter 7",
    "q": "Which description best fits a REIT?",
    "opts": [
      "A listed vehicle that owns or finances income-generating real estate assets.",
      "A debt instrument that guarantees zero market risk.",
      "A derivative that cannot distribute income.",
      "A private company that is never traded on an exchange."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> REITs provide listed access to income- producing real estate assets, subject to market and property risks.",
    "scenario": ""
  },
  {
    "num": 34,
    "ch": "Chapter 7",
    "q": "A private equity fund shows negative early-year returns due to set-up costs and management fees, followed by stronger returns after investments mature and exits occur. What pattern is this?",
    "opts": [
      "J-curve.",
      "L-curve.",
      "Flat yield curve.",
      "Calendar spread."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Private equity funds often show a J- curve pattern: early negative returns followed by later potential gains.",
    "scenario": ""
  },
  {
    "num": 35,
    "ch": "Chapter 7",
    "q": "A hedge fund buys a corporate bond that appears undervalued and hedges part of its market exposure by shorting a government bond of comparable tenor. Which broad strategy is this closest to?",
    "opts": [
      "Fixed income arbitrage.",
      "Long-only equity.",
      "Passive index replication.",
      "Commodity storage arbitrage only."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> The strategy attempts to exploit relative-value mispricing within fixed income while hedging broader rate exposure.",
    "scenario": ""
  },
  {
    "num": 36,
    "ch": "Chapter 7",
    "q": "Which statement about a Special Purpose Acquisition Company is most accurate?",
    "opts": [
      "SPAC investors typically have no secondary market liquidity.",
      "SPAC investors may be asked to vote on a proposed acquisition.",
      "SPACs always invest in a diversified portfolio of completed acquisitions from day one.",
      "SPAC prices must always equal accounting NAV exactly."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> SPAC structures commonly give shareholders a vote on the proposed business combination.",
    "scenario": ""
  },
  {
    "num": 37,
    "ch": "Chapter 8",
    "q": "A portfolio manager holds SGD12 million of domestic equities with beta 0.90 and wants to hedge broad market exposure using index futures. What approximate short futures notional is required?",
    "opts": [
      "SGD9.60 million.",
      "SGD10.80 million.",
      "SGD12.00 million.",
      "SGD13.33 million."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q37. Futures Hedge Notional</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. SGD10.80 million</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Hedge notional</div><div class=\"calc-line\">= Portfolio value × Beta.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD12,000,000 × 0.90.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD10,800,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Beta-adjusted market exposure is portfolio value multiplied by beta.</div></div>",
    "scenario": ""
  },
  {
    "num": 38,
    "ch": "Chapter 8",
    "q": "Which statement about futures contracts is false?",
    "opts": [
      "They are standardised contracts traded on organised exchanges.",
      "They are generally subject to margining.",
      "They may reference financial assets as well as commodities.",
      "They can only be settled by physical delivery and never by cash settlement."
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Many futures contracts are cash- settled, so physical delivery is not universal.",
    "scenario": ""
  },
  {
    "num": 39,
    "ch": "Chapter 8",
    "q": "An investor sells an uncovered call option and receives premium. Which payoff profile is most accurate?",
    "opts": [
      "Maximum gain is limited to premium received; losses can become very large if the underlying rises.",
      "Maximum gain is unlimited; losses are capped at zero.",
      "Both gain and loss are fixed at inception.",
      "The position benefits most from sharp underlying-price appreciation."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> A short call earns at most the premium but can lose heavily if the underlying rises above the strike.",
    "scenario": ""
  },
  {
    "num": 40,
    "ch": "Chapter 8",
    "q": "Using the case study, what is the net premium paid for Mr Lau's put spread?",
    "opts": [
      "SGD20,000.",
      "SGD44,000.",
      "SGD64,000.",
      "SGD84,000."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q40. Net Premium Paid</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. SGD44,000</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Net premium paid</div><div class=\"calc-line\">= Long put premium − Short put premium.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD64,000 − SGD20,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD44,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Net premium equals premium paid on the long put less premium received from selling the lower-strike put.</div></div>",
    "scenario": "Mr Lau implements a bearish put spread on 20,000 shares of Stock M. He buys a 3-month put with strike SGD50 for a total premium of SGD64,000 and sells a 3-month put with strike SGD42 for a total premium of SGD20,000."
  },
  {
    "num": 41,
    "ch": "Chapter 8",
    "q": "Using the case study, what is the breakeven stock price for the put spread?",
    "opts": [
      "SGD47.80.",
      "SGD48.20.",
      "SGD49.00.",
      "SGD52.20."
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q41. Put Spread Breakeven</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. SGD47.80</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Net premium per share</div><div class=\"calc-line\">= SGD44,000 ÷ 20,000 shares</div><div class=\"calc-line\">= SGD2.20.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Breakeven</div><div class=\"calc-line\">= Higher strike − Net premium per share.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD50.00 − SGD2.20.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD47.80.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> For a bearish put spread, breakeven equals the higher strike less net premium per share.</div></div>",
    "scenario": "Mr Lau implements a bearish put spread on 20,000 shares of Stock M. He buys a 3-month put with strike SGD50 for a total premium of SGD64,000 and sells a 3-month put with strike SGD42 for a total premium of SGD20,000."
  },
  {
    "num": 42,
    "ch": "Chapter 8",
    "q": "Using the case study, what is the maximum net gain of Mr Lau's put spread?",
    "opts": [
      "SGD44,000.",
      "SGD116,000.",
      "SGD160,000.",
      "SGD204,000."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q42. Maximum Net Gain of Put Spread</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. SGD116,000</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Strike spread per share</div><div class=\"calc-line\">= SGD50 − SGD42</div><div class=\"calc-line\">= SGD8.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Gross maximum payoff</div><div class=\"calc-line\">= SGD8 × 20,000</div><div class=\"calc-line\">= SGD160,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum net gain</div><div class=\"calc-line\">= Gross maximum payoff − Net premium paid.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD160,000 − SGD44,000</div><div class=\"calc-line\">= SGD116,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Maximum gain equals the strike spread less net premium, multiplied by the number of shares.</div></div>",
    "scenario": "Mr Lau implements a bearish put spread on 20,000 shares of Stock M. He buys a 3-month put with strike SGD50 for a total premium of SGD64,000 and sells a 3-month put with strike SGD42 for a total premium of SGD20,000."
  },
  {
    "num": 43,
    "ch": "Chapter 8",
    "q": "Stock N trades at SGD18.00. Which call option is in the money?",
    "opts": [
      "Call with strike SGD16.00.",
      "Call with strike SGD18.00.",
      "Call with strike SGD20.00.",
      "Call with strike SGD22.00."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> A call option is in the money when the underlying price exceeds the strike price.",
    "scenario": ""
  },
  {
    "num": 44,
    "ch": "Chapter 8",
    "q": "A call option trades at SGD2.80. The underlying stock is SGD31.50 and the strike price is SGD30.00. What is the option's time value?",
    "opts": [
      "SGD0.80.",
      "SGD1.30.",
      "SGD1.50.",
      "SGD2.80."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q44. Call Option Time Value</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. SGD1.30</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Intrinsic value</div><div class=\"calc-line\">= Stock price − Strike price.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD31.50 − SGD30.00</div><div class=\"calc-line\">= SGD1.50.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Time value</div><div class=\"calc-line\">= Option premium − Intrinsic value.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD2.80 − SGD1.50</div><div class=\"calc-line\">= SGD1.30.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Time value equals option premium less intrinsic value.</div></div>",
    "scenario": ""
  },
  {
    "num": 45,
    "ch": "Chapter 8",
    "q": "A far out-of-the-money call option has a low premium compared with near-the-money calls. Which statement is generally most accurate?",
    "opts": [
      "It typically has lower delta but may provide higher gearing.",
      "It typically has higher delta and lower leverage.",
      "It has no time value.",
      "It behaves exactly like a bond."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Far out-of-the-money calls often have lower delta but higher percentage sensitivity relative to premium paid.",
    "scenario": ""
  },
  {
    "num": 46,
    "ch": "Chapter 8",
    "q": "Which investment view is most suitable for a standard equity accumulator, assuming the investor is comfortable with the downside obligation to keep buying shares?",
    "opts": [
      "Mildly bullish.",
      "Strongly bearish.",
      "Completely market-neutral.",
      "Certain that the underlying will gap down sharply."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Accumulators are generally suited to a mildly bullish investor willing to accumulate at the strike under adverse scenarios.",
    "scenario": ""
  },
  {
    "num": 47,
    "ch": "Chapter 8",
    "q": "An equity accumulator has 210 accumulation days. If the underlying closes below strike on every day, the investor accumulates 300 shares daily at a strike price of SGD4.20. What is the maximum cash outlay?",
    "opts": [
      "SGD176,400.",
      "SGD252,000.",
      "SGD264,600.",
      "SGD315,000."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q47. Accumulator Maximum Outlay</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. SGD264,600</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum shares</div><div class=\"calc-line\">= 210 days × 300 shares</div><div class=\"calc-line\">= 63,000 shares.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum cash outlay</div><div class=\"calc-line\">= Maximum shares × Strike price.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 63,000 × SGD4.20.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD264,600.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Maximum outlay is the full worst-case daily share accumulation multiplied by the strike price.</div></div>",
    "scenario": ""
  },
  {
    "num": 48,
    "ch": "Chapter 8",
    "q": "A warrant on a stock trading at SGD8.40 costs SGD0.35, with a conversion ratio of 3 warrants for 1 share. What is the warrant's gearing ratio?",
    "opts": [
      "5x.",
      "6x.",
      "8x.",
      "12x."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q48. Warrant Gearing Ratio</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 8x</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Gearing</div><div class=\"calc-line\">= Share price ÷ (Warrant price × Conversion ratio).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 8.40 ÷ (0.35 × 3).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 8.40 ÷ 1.05.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= 8×.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Gearing compares the stock price with the effective warrant cost required for one share-equivalent exposure.</div></div>",
    "scenario": ""
  },
  {
    "num": 49,
    "ch": "Chapter 9",
    "q": "A SGD investor buys a dual currency investment that may repay principal in EUR at maturity. Which investor profile best fits the product?",
    "opts": [
      "An investor who absolutely cannot receive EUR.",
      "An investor who is comfortable potentially receiving EUR.",
      "An investor seeking a guaranteed SGD principal regardless of market moves.",
      "An investor who refuses all currency conversion risk."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A DCI investor must be willing to receive the alternate currency if the conversion condition is met.",
    "scenario": ""
  },
  {
    "num": 50,
    "ch": "Chapter 9",
    "q": "Using the case study, the final prices at maturity are A = 36, B = 68, and C = 78. Which stock is the worst performer on a percentage basis?",
    "opts": [
      "Stock A.",
      "Stock B.",
      "Stock C.",
      "All three perform equally."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q50. Worst-Performing Stock</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. Stock C</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Performance ratio</div><div class=\"calc-line\">= 36 ÷ 40</div><div class=\"calc-line\">= 90%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Performance ratio</div><div class=\"calc-line\">= 68 ÷ 80</div><div class=\"calc-line\">= 85%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Performance ratio</div><div class=\"calc-line\">= 78 ÷ 100</div><div class=\"calc-line\">= 78%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Stock C has the lowest performance ratio, so it is the worst-performing stock.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Performance must be measured relative to each stock's own initial price.</div></div>",
    "scenario": "Ms Chan invests SGD800,000 in a 6-month worst-of basket equity-linked note on Stocks A, B, and C. Initial prices are A = 40, B = 80, C = 100. The strike is 85% of each initial price. If share delivery is triggered at maturity, the note delivers the worst-performing stock based on principal divided by that stock's strike price."
  },
  {
    "num": 51,
    "ch": "Chapter 9",
    "q": "Using the case study and assuming share delivery is triggered, how many shares of the worst- performing stock are delivered?",
    "opts": [
      "8,000 shares.",
      "9,412 shares.",
      "10,000 shares.",
      "12,308 shares."
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q51. Shares Delivered in the ELN</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 9,412 shares</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Worst-performing stock</div><div class=\"calc-line\">= Stock C.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Strike price of Stock C</div><div class=\"calc-line\">= 100 × 85%</div><div class=\"calc-line\">= SGD85.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Shares delivered</div><div class=\"calc-line\">= Principal ÷ Strike price.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD800,000 ÷ SGD85</div><div class=\"calc-line\">= 9,411.76, approximately 9,412 shares.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Share delivery is calculated using principal divided by the strike price of the worst-performing stock.</div></div>",
    "scenario": "Ms Chan invests SGD800,000 in a 6-month worst-of basket equity-linked note on Stocks A, B, and C. Initial prices are A = 40, B = 80, C = 100. The strike is 85% of each initial price. If share delivery is triggered at maturity, the note delivers the worst-performing stock based on principal divided by that stock's strike price."
  },
  {
    "num": 52,
    "ch": "Chapter 9",
    "q": "If a worst-of basket note replaces three highly correlated stocks with three lower-correlated stocks, all else equal, which pricing implication is generally most plausible?",
    "opts": [
      "The product risk falls, so the coupon must increase.",
      "The product risk rises, so the coupon may increase for the same strike and tenor.",
      "Correlation has no relevance to worst-of basket risk.",
      "The strike must always rise to 100%."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Lower correlation raises the likelihood that at least one underlying performs poorly, increasing worst-of risk and supporting higher coupon.",
    "scenario": "Ms Chan invests SGD800,000 in a 6-month worst-of basket equity-linked note on Stocks A, B, and C. Initial prices are A = 40, B = 80, C = 100. The strike is 85% of each initial price. If share delivery is triggered at maturity, the note delivers the worst-performing stock based on principal divided by that stock's strike price."
  },
  {
    "num": 53,
    "ch": "Chapter 9",
    "q": "Which statement about a structured product's embedded derivatives is most accurate?",
    "opts": [
      "Embedded derivatives shape the product's payoff profile and risk-return trade-off.",
      "Embedded derivatives remove all issuer credit risk.",
      "Embedded derivatives make suitability analysis unnecessary.",
      "Embedded derivatives guarantee the investor's preferred outcome."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Structured products derive their distinctive payoff from embedded derivative components, which also affect risk and suitability.",
    "scenario": ""
  },
  {
    "num": 54,
    "ch": "Chapter 10",
    "q": "Which purpose is least typical for a high-net-worth client's private-bank Lombard-style credit facility?",
    "opts": [
      "Obtaining liquidity without immediately selling investments.",
      "Financing additional investment exposure.",
      "Broadening the range of investment opportunities.",
      "Funding routine operating payroll of an unrelated business as the primary purpose."
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Private-bank investment-backed credit is primarily linked to liquidity and investment needs, not ordinary corporate working-capital finance.",
    "scenario": ""
  },
  {
    "num": 55,
    "ch": "Chapter 10",
    "q": "Using the case study, what is the maximum additional amount Mr Raman can draw immediately?",
    "opts": [
      "SGD650,000.",
      "SGD750,000.",
      "SGD900,000.",
      "SGD1,850,000."
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q55. Maximum Additional Loan Drawdown</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. SGD650,000</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Facility headroom</div><div class=\"calc-line\">= SGD4,000,000 − SGD3,100,000</div><div class=\"calc-line\">= SGD900,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Collateral headroom</div><div class=\"calc-line\">= SGD3,750,000 − SGD3,100,000</div><div class=\"calc-line\">= SGD650,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum drawdown is the lower of facility headroom and collateral headroom.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= SGD650,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The binding constraint is the smaller of facility headroom and collateral headroom.</div></div>",
    "scenario": "Mr Raman has a private-bank credit facility of SGD4.0 million. His current loan outstanding is SGD3.1 million. His pledged portfolio currently has market value SGD5.6 million and total collateral value SGD3.75 million."
  },
  {
    "num": 56,
    "ch": "Chapter 10",
    "q": "Which factor can reasonably reduce the loanable value assigned to a bond used as collateral?",
    "opts": [
      "Lower credit quality.",
      "Longer tenor and higher price volatility.",
      "Currency or liquidity risk.",
      "All of the above."
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Credit quality, tenor/volatility, currency risk, and liquidity can all affect collateral lending value.",
    "scenario": ""
  },
  {
    "num": 57,
    "ch": "Chapter 10",
    "q": "A pledged portfolio has total market value SGD4.2 million, collateral value SGD2.9 million, and loan exposure SGD3.05 million. What is the collateral erosion ratio?",
    "opts": [
      "8.33%.",
      "10.00%.",
      "11.54%.",
      "15.00%."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q57. Collateral Erosion Ratio</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 11.54%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Collateral erosion ratio</div><div class=\"calc-line\">= (Loan exposure − Collateral value) ÷ (Market value − Collateral value).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= (3.05m − 2.90m) ÷ (4.20m − 2.90m).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 0.15m ÷ 1.30m.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= 11.54%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The collateral erosion ratio compares the collateral shortfall with the non- collateralised equity cushion.</div></div>",
    "scenario": ""
  },
  {
    "num": 58,
    "ch": "Chapter 10",
    "q": "Using the case study, if AUD/USD falls to 0.7100, what is Ms Evelyn's unrealised loss?",
    "opts": [
      "USD120,000.",
      "USD140,000.",
      "USD160,000.",
      "USD180,000."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q58. Unrealised FX Loss</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. USD160,000</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Unrealised loss</div><div class=\"calc-line\">= AUD amount × (Entry rate − Current rate).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= 4,000,000 × (0.7500 − 0.7100).</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= 4,000,000 × 0.0400.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= USD160,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> A long AUD/USD position loses value when AUD depreciates against USD.</div></div>",
    "scenario": "Ms Evelyn trades FX with USD800,000 cash margin. Her bank's margin scheme requires 10% initial margin, 6% maintenance margin, and 4% close-out margin. She is long AUD4 million against USD at AUD/USD 0.7500."
  },
  {
    "num": 59,
    "ch": "Chapter 10",
    "q": "Using the case study and current AUD/USD of 0.7100, what is Ms Evelyn's margin position based on remaining cash margin divided by original USD contract value?",
    "opts": [
      "16.00%.",
      "18.67%.",
      "21.33%.",
      "24.00%."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q59. FX Margin Position</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. 21.33%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Original USD contract value</div><div class=\"calc-line\">= AUD4,000,000 × 0.7500</div><div class=\"calc-line\">= USD3,000,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Remaining cash margin</div><div class=\"calc-line\">= USD800,000 − USD160,000</div><div class=\"calc-line\">= USD640,000.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Margin position</div><div class=\"calc-line\">= Remaining cash margin ÷ Original contract value.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">= USD640,000 ÷ USD3,000,000</div><div class=\"calc-line\">= 21.33%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Margin position reflects remaining cash margin after unrealised loss relative to original contract value.</div></div>",
    "scenario": "Ms Evelyn trades FX with USD800,000 cash margin. Her bank's margin scheme requires 10% initial margin, 6% maintenance margin, and 4% close-out margin. She is long AUD4 million against USD at AUD/USD 0.7500."
  },
  {
    "num": 60,
    "ch": "Chapter 10",
    "q": "After closing her AUD/USD position, Ms Evelyn has USD520,000 remaining cash margin. If she wants to open a new EUR/USD position and the bank's initial margin remains 10%, what is the maximum USD notional exposure she can establish?",
    "opts": [
      "USD2.6 million.",
      "USD4.2 million.",
      "USD5.2 million.",
      "USD8.0 million."
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Q60. Maximum USD Notional Exposure</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. USD5.2 million</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Maximum USD notional</div><div class=\"calc-line\">= Remaining cash margin ÷ Initial margin requirement.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">= USD520,000 ÷ 10%.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">= USD5,200,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Maximum notional equals available cash margin divided by the initial margin requirement.</div></div>",
    "scenario": "Ms Evelyn trades FX with USD800,000 cash margin. Her bank's margin scheme requires 10% initial margin, 6% maintenance margin, and 4% close-out margin. She is long AUD4 million against USD at AUD/USD 0.7500."
  }
];

  var practiceQuizSet2Data = [
  {
    "num": 1,
    "ch": "Chapter 1",
    "q": "Which economic indicator is traditionally considered one of the strongest early predictors of an impending economic recession when it inverts?",
    "opts": [
      "Consumer Price Index (CPI)",
      "The Yield Curve",
      "Unemployment Rate",
      "Purchasing Managers' Index (PMI)"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> An inverted yield curve (where short-term interest rates are higher than long-term rates) typically reflects market expectations that central banks will be forced to cut rates in the future due to economic weakness.",
    "scenario": ""
  },
  {
    "num": 2,
    "ch": "Chapter 1",
    "q": "If the Monetary Authority of Singapore (MAS) decides to \"steepen the slope\" of the S$NEER policy band, what is the primary intended macroeconomic effect?",
    "opts": [
      "Stimulate export growth by weakening the SGD",
      "Curb imported inflation by allowing the SGD to appreciate at a faster pace",
      "Increase domestic overnight interest rates",
      "Expand the government's fiscal deficit"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> A steeper upward slope of the policy band allows the Singapore Dollar to appreciate faster against a basket of currencies, which makes imported goods cheaper and helps cool domestic inflation.",
    "scenario": ""
  },
  {
    "num": 3,
    "ch": "Chapter 1",
    "q": "An investor refuses to sell a stock that has dropped 40% in value because they are waiting for it to \"get back to what I paid for it.\" Which behavioral bias is this investor exhibiting?",
    "opts": [
      "Hindsight bias",
      "Anchoring bias",
      "Loss aversion",
      "Herding"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Anchoring occurs when an investor fixates on a specific, often irrelevant number (in this case, their initial purchase price) rather than evaluating the asset based on its current fundamental value or future prospects.",
    "scenario": ""
  },
  {
    "num": 4,
    "ch": "Chapter 1",
    "q": "In technical analysis, what does a \"Moving Average\" indicator primarily help a trader identify?",
    "opts": [
      "The intrinsic, fundamental value of a company",
      "The overall direction of the price trend by smoothing out daily volatility",
      "The exact, guaranteed support and resistance levels for the next week",
      "The dividend yield over the past year"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Moving averages filter out the \"noise\" of random short-term price fluctuations, making it easier for technical analysts to identify the underlying direction of a market trend.",
    "scenario": ""
  },
  {
    "num": 5,
    "ch": "Chapter 1",
    "q": "Which of the following is an example of a lagging economic indicator?",
    "opts": [
      "Building permits for new private housing",
      "Stock market indices (e.g., S&P 500)",
      "Corporate profits",
      "Average weekly hours worked in manufacturing"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Corporate profits are reported after the economic activity (sales, production, expenses) has already occurred, making them a lagging indicator that confirms a trend rather than predicting it.",
    "scenario": ""
  },
  {
    "num": 6,
    "ch": "Chapter 1",
    "q": "Which of the following actions represents an expansionary fiscal policy?",
    "opts": [
      "Raising corporate tax rates",
      "The central bank buying government bonds in the open market",
      "Reducing government spending on infrastructure projects",
      "Increasing government subsidies and welfare payouts"
    ],
    "ans": 3,
    "expl": "<strong>Short reason:</strong> Fiscal policy is controlled by the government via taxes and spending. Increasing subsidies puts more money into the hands of consumers and businesses, which expands economic activity. (Option B is monetary policy, not fiscal).",
    "scenario": ""
  },
  {
    "num": 7,
    "ch": "Chapter 2",
    "q": "An investor buys 2,000 shares of Alpha Corp at $15.00 each. Over the year, they receive $0.50 per share in dividends. At the end of the year, they sell all shares at $18.00 each. What is the total holding period return?",
    "opts": [
      "20.00%",
      "23.33%",
      "25.00%",
      "30.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q7</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 23.33%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Purchase Price</div><div class=\"calc-line\">= 15.00 Sale Price</div><div class=\"calc-line\">= 18.00 Income (Dividend)</div><div class=\"calc-line\">= 0.50 Capital Gain</div><div class=\"calc-line\">= 18.00 - 15.00</div><div class=\"calc-line\">= 3.00 Total Profit per share</div><div class=\"calc-line\">= 3.00 + 0.50</div><div class=\"calc-line\">= 3.50</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Total Return</div><div class=\"calc-line\">= (Total Profit ÷ Initial Purchase Price)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Total Return</div><div class=\"calc-line\">= 3.50 ÷ 15.00</div><div class=\"calc-line\">= 0.2333</div><div class=\"calc-line\">= 23.33%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Total return must include both capital appreciation and income (dividends) generated over the initial investment amount.</div></div>",
    "scenario": ""
  },
  {
    "num": 8,
    "ch": "Chapter 2",
    "q": "An investment grows from $10,000 to $14,049.28 over exactly 3 years. No additional cash was added or withdrawn. What is the annualised compound return of this investment?",
    "opts": [
      "11.50%",
      "12.00%",
      "13.50%",
      "40.49%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q8</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 12.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Initial Value (PV)</div><div class=\"calc-line\">= 10,000 Ending Value (FV)</div><div class=\"calc-line\">= 14,049.28 Number of years (n)</div><div class=\"calc-line\">= 3</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Annualised Return</div><div class=\"calc-line\">= (FV ÷ PV)^(1 ÷ n) - 1 Annualised Return</div><div class=\"calc-line\">= (14,049.28 ÷ 10,000)^(1 ÷ 3) - 1 Annualised Return</div><div class=\"calc-line\">= (1.404928)^(1 ÷ 3) - 1 Annualised Return</div><div class=\"calc-line\">= 1.12 - 1</div><div class=\"calc-line\">= 0.12</div><div class=\"calc-line\">= 12.00%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Annualised return calculates the equivalent, compounded yearly rate required to achieve the total multi-year return.</div></div>",
    "scenario": ""
  },
  {
    "num": 9,
    "ch": "Chapter 2",
    "q": "The process of determining the long-term baseline mix of asset classes (e.g., 60% equities, 40% bonds) that aligns with a client's specific risk profile and objectives is called:",
    "opts": [
      "Tactical Asset Allocation",
      "Security Selection",
      "Strategic Asset Allocation",
      "Performance Attribution"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Strategic Asset Allocation (SAA) establishes the permanent, long-term target portfolio weights. Tactical Asset Allocation (TAA) involves short-term, temporary deviations from the SAA to exploit market conditions.",
    "scenario": ""
  },
  {
    "num": 10,
    "ch": "Chapter 2",
    "q": "A portfolio has the following expected scenarios over the next year: a 30% probability of returning +20%, a 50% probability of returning +8%, and a 20% probability of losing -10%. What is the expected return of the portfolio?",
    "opts": [
      "6.00%",
      "8.00%",
      "10.00%",
      "18.00%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q10</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 8.00%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">E(R)</div><div class=\"calc-line\">= (Probability 1 × Return 1) + (Probability 2 × Return 2) + (Probability 3 × Return 3) E(R)</div><div class=\"calc-line\">= (0.30 × 0.20) + (0.50 × 0.08) + (0.20 × -0.10) E(R)</div><div class=\"calc-line\">= 0.060 + 0.040 - 0.020 E(R)</div><div class=\"calc-line\">= 0.080</div><div class=\"calc-line\">= 8.00%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The expected return is the weighted average of all possible returns, calculated by multiplying each outcome by its probability.</div></div>",
    "scenario": ""
  },
  {
    "num": 11,
    "ch": "Chapter 2",
    "q": "To accurately measure the performance of a fund manager without the distorting effects of a client's random cash deposits or withdrawals, which calculation method is used?",
    "opts": [
      "Internal Rate of Return (IRR)",
      "Time-Weighted Rate of Return (TWR)",
      "Dollar-Weighted Rate of Return (DWR)",
      "Portfolio Yield"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Time-weighted return (TWR) breaks the performance into sub-periods every time there is an external cash flow, mathematically neutralizing the impact of the client's deposit/withdrawal timing on the manager's actual investment decisions.",
    "scenario": ""
  },
  {
    "num": 12,
    "ch": "Chapter 2",
    "q": "A bond portfolio yields a nominal return of 6.5% for the year. If the inflation rate over that same year was 2.5%, what is the exact real rate of return?",
    "opts": [
      "3.90%",
      "4.00%",
      "4.10%",
      "9.00%"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q12</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 3.90%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Nominal Return</div><div class=\"calc-line\">= 0.065 Inflation Rate</div><div class=\"calc-line\">= 0.025</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Real Return = [(1 + Nominal Return) ÷ (1 + Inflation Rate)] - 1</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Real Return</div><div class=\"calc-line\">= (1.065 ÷ 1.025) - 1</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Real Return</div><div class=\"calc-line\">= 1.03902 - 1</div><div class=\"calc-line\">= 0.03902</div><div class=\"calc-line\">= 3.90%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The real rate of return accounts for the loss of purchasing power due to inflation. (Using the exact Fisher formula, not simple subtraction).</div></div>",
    "scenario": ""
  },
  {
    "num": 13,
    "ch": "Chapter 2",
    "q": "Which risk metric specifically measures an asset's systematic risk relative to the overall market?",
    "opts": [
      "Standard Deviation",
      "Alpha",
      "Beta",
      "Sharpe Ratio"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Beta measures how volatile an asset is compared to the broader market index. A beta of 1.0 means it moves with the market; a beta > 1 means it is more volatile than the market (higher systematic risk).",
    "scenario": ""
  },
  {
    "num": 14,
    "ch": "Chapter 2",
    "q": "An investor places $500,000 into a 180-day SGD fixed deposit at 3.00% p.a. Assuming a 365-day base year convention for SGD, what is the interest earned at maturity?",
    "opts": [
      "$7,397.26",
      "$7,500.00",
      "$15,000.00",
      "$30,000.00"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 2 Q14</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. $7,397.26</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= Principal × Rate × (Days ÷ Base Year)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= 500,000 × 0.03 × (180 ÷ 365)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= 15,000 × 0.4931506</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= 7,397.26.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Simple money market interest is calculated on a pro-rata basis over the base year. SGD and GBP use a 365-day base, while USD uses a 360-day base.</div></div>",
    "scenario": ""
  },
  {
    "num": 15,
    "ch": "Chapter 3",
    "q": "Which of the following yield curve theories suggests that long-term interest rates are purely a reflection of the market's expectation of future short-term interest rates?",
    "opts": [
      "Liquidity Preference Theory",
      "Pure Expectations Theory",
      "Market Segmentation Theory",
      "Preferred Habitat Theory"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The Pure Expectations Theory posits that investors do not demand a premium for holding longer-term bonds; therefore, the shape of the yield curve is solely determined by where the market thinks short-term rates are heading.",
    "scenario": ""
  },
  {
    "num": 16,
    "ch": "Chapter 3",
    "q": "A bond has a par value of $1,000 and pays a 5.5% annual coupon (paid semi-annually). If the bond is currently trading in the secondary market at $980, what is its Current Yield?",
    "opts": [
      "5.50%",
      "5.61%",
      "11.00%",
      "11.22%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 3 Q16</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 5.61%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Annual Coupon</div><div class=\"calc-line\">= 5.5% of 1,000</div><div class=\"calc-line\">= 55.00</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Current Market Price</div><div class=\"calc-line\">= 980.00</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Current Yield</div><div class=\"calc-line\">= Annual Coupon ÷ Current Market Price</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Current Yield</div><div class=\"calc-line\">= 55.00 ÷ 980.00</div><div class=\"calc-line\">= 0.05612</div><div class=\"calc-line\">= 5.61%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Current Yield focuses solely on the annual income generated relative to the current market price, disregarding the par value or semi-annual frequency.</div></div>",
    "scenario": ""
  },
  {
    "num": 17,
    "ch": "Chapter 3",
    "q": "An investor buys a corporate bond with a clean price of $105.00. The bond pays a 6% annual coupon semi-annually (i.e., $3 per $100 face value every 180 days). Exactly 60 days have passed since the last coupon payment. What is the \"Dirty Price\" (invoice price) the investor must pay?",
    "opts": [
      "$105.00",
      "$106.00",
      "$108.00",
      "$111.00"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 3 Q17</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $106.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Semi-annual coupon payment</div><div class=\"calc-line\">= 3.00 Fraction of period passed</div><div class=\"calc-line\">= 60 days ÷ 180 days</div><div class=\"calc-line\">= 1 ÷ 3</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Accrued</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Interest</div><div class=\"calc-line\">= 3.00 × (1 ÷ 3)</div><div class=\"calc-line\">= 1.00</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">Dirty Price</div><div class=\"calc-line\">= Clean Price + Accrued Interest</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 5</div><div class=\"calc-working\"><div class=\"calc-line\">Dirty Price</div><div class=\"calc-line\">= 105.00 + 1.00</div><div class=\"calc-line\">= 106.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The buyer must compensate the seller for the interest that has accrued since the last coupon payment.</div></div>",
    "scenario": ""
  },
  {
    "num": 18,
    "ch": "Chapter 3",
    "q": "Holding all other factors constant, what is the relationship between a bond's coupon rate and its duration?",
    "opts": [
      "A higher coupon rate results in a longer duration.",
      "A higher coupon rate results in a shorter duration.",
      "Coupon rate has no effect on duration; only maturity matters.",
      "A higher coupon rate makes the duration negative."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Duration measures the weighted average time to receive a bond's cash flows. Higher coupon payments mean the investor recovers their initial investment faster, thereby shortening the bond's duration (and lowering its price risk).",
    "scenario": ""
  },
  {
    "num": 19,
    "ch": "Chapter 4",
    "q": "Which type of preference share legally entitles the holder to receive any unpaid dividends from past years before any dividends can be paid to ordinary shareholders?",
    "opts": [
      "Participating preference shares",
      "Convertible preference shares",
      "Cumulative preference shares",
      "Redeemable preference shares"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> If a company suspends its dividend payments, cumulative preference shares accrue those missed payments in arrears. These accumulated dividends must be fully paid out before ordinary shareholders see a single cent.",
    "scenario": ""
  },
  {
    "num": 20,
    "ch": "Chapter 4",
    "q": "A company's stock is currently trading at $45.00 per share. It recently paid a quarterly dividend of $0.30 per share. Assuming this dividend amount remains constant, what is the annualized Dividend Yield?",
    "opts": [
      "0.67%",
      "2.67%",
      "3.00%",
      "4.50%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 4 Q20</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 2.67%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Annualized Dividend</div><div class=\"calc-line\">= 0.30 × 4 quarters</div><div class=\"calc-line\">= 1.20 Current Share Price</div><div class=\"calc-line\">= 45.00</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= (Annual Dividend ÷ Share Price) × 100</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">Dividend Yield</div><div class=\"calc-line\">= (1.20 ÷ 45.00) × 100</div><div class=\"calc-line\">= 0.02666 × 100</div><div class=\"calc-line\">= 2.67%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> To calculate the annualized yield, you must first convert the quarterly dividend into an annual figure.</div></div>",
    "scenario": ""
  },
  {
    "num": 21,
    "ch": "Chapter 4",
    "q": "A publicly listed firm reports an annual net income of $15 million and has 3 million shares outstanding. If the stock is currently trading at $60.00 per share, what is its Price-to-Earnings (P/E) ratio?",
    "opts": [
      "4x",
      "12x",
      "15x",
      "20x"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 4 Q21</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 12x</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Calculate Earnings Per Share (EPS)</div><div class=\"calc-line\">= Net Income ÷ Shares Outstanding</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">EPS</div><div class=\"calc-line\">= 15,000,000 ÷ 3,000,000</div><div class=\"calc-line\">= 5.00 per share.</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 3</div><div class=\"calc-working\"><div class=\"calc-line\">P ÷ E Ratio</div><div class=\"calc-line\">= Market Price per Share ÷ EPS</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 4</div><div class=\"calc-working\"><div class=\"calc-line\">P ÷ E Ratio</div><div class=\"calc-line\">= 60.00 ÷ 5.00</div><div class=\"calc-line\">= 12x.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The P/E ratio compares the stock's current price to its per-share earnings.</div></div>",
    "scenario": ""
  },
  {
    "num": 22,
    "ch": "Chapter 4",
    "q": "When a company announces a rights issue (e.g., a 1-for-4 issue) at a discount to the current market price, what typically happens to the theoretical ex-rights price (TERP) compared to the pre-announcement market price?",
    "opts": [
      "TERP is higher than the pre-announcement price.",
      "TERP is exactly equal to the pre-announcement price.",
      "TERP is lower than the pre-announcement price.",
      "TERP falls to zero."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Because the company is issuing new shares at a discount (a cheaper price than the market), the overall value of the shares is diluted. Therefore, the blended theoretical price after the rights issue (TERP) will be lower than the original market price.",
    "scenario": ""
  },
  {
    "num": 23,
    "ch": "Chapter 4",
    "q": "Using the Gordon Growth Model, calculate the intrinsic value of a stock that is expected to pay a dividend (D_1) of $2.00 next year. The dividend is expected to grow at a constant rate of 5% per year, and the investor's required rate of return is 9%.",
    "opts": [
      "$22.22",
      "$40.00",
      "$50.00",
      "$52.50"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 4 Q23</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. $50.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Expected Dividend Next Year (D_1)</div><div class=\"calc-line\">= 2.00 (Note: The question gives D_1 directly, so no need to multiply by 1+g). Growth Rate (g)</div><div class=\"calc-line\">= 5% (0.05) Required Return (k)</div><div class=\"calc-line\">= 9% (0.09)</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Value (P_0)</div><div class=\"calc-line\">= D_1 ÷ (k - g) Value (P_0)</div><div class=\"calc-line\">= 2.00 ÷ (0.09 - 0.05) Value (P_0)</div><div class=\"calc-line\">= 2.00 ÷ 0.04</div><div class=\"calc-line\">= 50.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The Gordon Growth Model calculates the present value of an infinite series of future dividends that grow at a constant rate.</div></div>",
    "scenario": ""
  },
  {
    "num": 24,
    "ch": "Chapter 5",
    "q": "In the standard currency quote GBP/USD = 1.2550, which currency is the term (quote) currency, and what does the number represent?",
    "opts": [
      "GBP is the term currency; it means 1 USD can be exchanged for 1.2550 GBP.",
      "USD is the term currency; it means 1 GBP can be exchanged for 1.2550 USD.",
      "GBP is the term currency; it means 1.2550 GBP can be exchanged for 1 USD.",
      "USD is the term currency; it means 1.2550 USD can be exchanged for 1.2550 GBP."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The first currency (GBP) is the base currency (always equal to 1 unit). The second currency (USD) is the term or quote currency, representing how much of that currency is needed to buy 1 unit of the base currency.",
    "scenario": ""
  },
  {
    "num": 25,
    "ch": "Chapter 5",
    "q": "Given the following spot rates: USD/JPY = 150.00 and EUR/USD = 1.1000. What is the calculated cross rate for EUR/JPY?",
    "opts": [
      "0.0073",
      "136.36",
      "151.10",
      "165.00"
    ],
    "ans": 3,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 5 Q25</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> d. 165.00</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">EUR ÷ JPY</div><div class=\"calc-line\">= 1.1000 × 150.00</div><div class=\"calc-line\">= 165.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> To find the EUR/JPY cross rate, you multiply the two rates because the USD terms cancel each other out (EUR/USD x USD/JPY = EUR/JPY).</div></div>",
    "scenario": ""
  },
  {
    "num": 26,
    "ch": "Chapter 5",
    "q": "The spot rate for AUD/USD is 0.6500. The 6-month forward points are quoted by a dealer as +35. What is the outright 6-month forward exchange rate?",
    "opts": [
      "0.6465",
      "0.6535",
      "0.6850",
      "1.0000"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 5 Q26</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 0.6535</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Forward Rate</div><div class=\"calc-line\">= Spot Rate + Forward Points</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Forward Rate</div><div class=\"calc-line\">= 0.6500 + 0.0035</div><div class=\"calc-line\">= 0.6535.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Forward points are added to the spot rate when the base currency is at a forward premium (indicated by a positive number). 35 pips = 0.0035.</div></div>",
    "scenario": ""
  },
  {
    "num": 27,
    "ch": "Chapter 6",
    "q": "An investor who writes (sells) a Put Option has the:",
    "opts": [
      "Right to buy the underlying asset at the strike price.",
      "Right to sell the underlying asset at the strike price.",
      "Obligation to buy the underlying asset at the strike price if exercised by the buyer.",
      "Obligation to sell the underlying asset at the strike price if exercised by the buyer."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> The buyer of a put option has the right to sell. Therefore, the seller (writer) of that put option takes on the corresponding obligation to buy the asset at the agreed strike price if the buyer chooses to exercise it.",
    "scenario": ""
  },
  {
    "num": 28,
    "ch": "Chapter 6",
    "q": "An investor holds a Call Option on Stock Z with a strike price of $80. At expiration, Stock Z is trading in the open market at $72. What is the intrinsic value of this option?",
    "opts": [
      "-$8",
      "$0",
      "$8",
      "$72"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 6 Q28</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $0</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Intrinsic Value of a Call</div><div class=\"calc-line\">= Maximum of (Market Price - Strike Price, 0) Intrinsic Value</div><div class=\"calc-line\">= Max (72 - 80, 0)</div><div class=\"calc-line\">= Max (-8, 0)</div><div class=\"calc-line\">= 0.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Intrinsic value cannot be negative. A call option gives the right to buy at the strike price ($80). Since the investor can buy the stock cheaper in the open market ($72), they will simply let the option expire worthless.</div></div>",
    "scenario": ""
  },
  {
    "num": 29,
    "ch": "Chapter 6",
    "q": "A wheat farmer wants to protect against a potential drop in wheat prices before the upcoming harvest. Which futures strategy is most appropriate?",
    "opts": [
      "A Short Hedge (Sell wheat futures)",
      "A Long Hedge (Buy wheat futures)",
      "Buy wheat call options",
      "Enter into a currency swap"
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> The farmer already physically owns the wheat (they are \"long\" physical wheat). To protect against falling prices, they must take an opposing \"short\" position in the futures market by selling wheat futures today to lock in the current price.",
    "scenario": ""
  },
  {
    "num": 30,
    "ch": "Chapter 6",
    "q": "An investor buys a Put Option with a strike price of $50, paying a premium of $3. At expiration, the underlying stock price has plummeted to $41. What is the investor's net profit per share?",
    "opts": [
      "$3",
      "$6",
      "$9",
      "$12"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 6 Q30</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. $6</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Option Payoff at Expiration</div><div class=\"calc-line\">= Strike Price - Market Price</div><div class=\"calc-line\">= 50 - 41</div><div class=\"calc-line\">= 9 Less Premium Paid = -3</div></div></div><div class=\"calc-row\"><div class=\"calc-stage\">Step 2</div><div class=\"calc-working\"><div class=\"calc-line\">Net Profit</div><div class=\"calc-line\">= 9 - 3</div><div class=\"calc-line\">= 6.00.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> The net profit accounts for the payout at expiration minus the initial premium cost to purchase the option.</div></div>",
    "scenario": ""
  },
  {
    "num": 31,
    "ch": "Chapter 6",
    "q": "In a standard plain vanilla interest rate swap, what is actually exchanged between the two counterparties?",
    "opts": [
      "The full notional principal amount at inception.",
      "Equity shares of equal value.",
      "Only the net difference in the calculated interest payments.",
      "Both the principal and the interest payments in different currencies."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> In a vanilla interest rate swap (in the same currency), the notional principal is never exchanged. The counterparties simply calculate their respective interest obligations (fixed vs. floating) and exchange only the net difference. Here is Batch 3, covering the final chapters: Chapter 7 (Unit Trusts), Chapter 8 (Alternative Investments), Chapter 9 (Structured Products), and Chapter 10 (Credit and Leverage) (Questions 32 to 60). These complete your set of 60 practice questions.",
    "scenario": ""
  },
  {
    "num": 32,
    "ch": "Chapter 7",
    "q": "A fund manager calculates the daily NAV of an open-ended fund. If the fund manager decides to change the valuation methodology for an illiquid asset within the fund, what is the primary risk for the investor?",
    "opts": [
      "Increased management fees",
      "A sudden change in the NAV per unit, potentially leading to unfair valuation for exiting or entering investors",
      "The fund will automatically be delisted",
      "The fund will be converted into a closed-ended fund"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Changes in valuation policy can create \"valuation gaps\" where the NAV does not accurately reflect current market conditions, allowing some investors to unfairly benefit at the expense of others.",
    "scenario": ""
  },
  {
    "num": 33,
    "ch": "Chapter 7",
    "q": "A fund has a Total Expense Ratio (TER) of 1.5%. How does this affect the investor's returns?",
    "opts": [
      "It is a one-time fee paid at the point of purchase.",
      "It is deducted from the investor's personal bank account.",
      "It represents the annual percentage of the fund's net assets used to pay for management and administrative costs, directly reducing the fund's NAV.",
      "It is only charged if the fund outperforms its benchmark."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> The TER is an operational drag on the fund. Because these fees are paid out of the fund's assets, the daily NAV is effectively lower than it would have been without these costs.",
    "scenario": ""
  },
  {
    "num": 34,
    "ch": "Chapter 7",
    "q": "Why might an investor choose an ETF over an actively managed Unit Trust?",
    "opts": [
      "To ensure 100% principal protection.",
      "To gain exposure to a broad market index at a lower expense ratio with the flexibility of intraday trading.",
      "To avoid all market risk.",
      "To ensure the fund manager outperforms the benchmark every year."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> ETFs are generally passive and cheaper (lower TER) than active funds. The ability to trade them on an exchange during market hours is a key functional advantage.",
    "scenario": ""
  },
  {
    "num": 35,
    "ch": "Chapter 7",
    "q": "What is the \"Tracking Error\" of an index-tracking Unit Trust?",
    "opts": [
      "The difference between the buy and sell price of the units.",
      "The standard deviation of the difference between the fund's return and its benchmark's return.",
      "The fee paid to the index provider.",
      "The error rate in the manager's trade execution."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Tracking error quantifies how much a fund's performance \"wanders\" away from the performance of the index it is supposed to be replicating.",
    "scenario": ""
  },
  {
    "num": 36,
    "ch": "Chapter 7",
    "q": "When an investor redeems units in a dual-priced fund, the price they receive is the:",
    "opts": [
      "Offer price",
      "Bid price",
      "Mid-price",
      "Par value"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In a dual-priced system, the \"Offer\" is the price you buy at, and the \"Bid\" (which is lower) is the price you sell (redeem) at. The difference is the spread.",
    "scenario": ""
  },
  {
    "num": 37,
    "ch": "Chapter 8",
    "q": "A Hedge Fund manager achieves a 25% return. The fee structure is \"2 and 20\" with a hurdle rate of 5%. Calculate the total fees payable on a $1,000,000 investment.",
    "opts": [
      "$20,000",
      "$40,000",
      "$60,000",
      "$100,000"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 8 Q37</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. $60,000</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Management Fee</div><div class=\"calc-line\">= 2% of 1,000,000</div><div class=\"calc-line\">= 20,000. Profit</div><div class=\"calc-line\">= 25% of 1,000,000</div><div class=\"calc-line\">= 250,000. Hurdle</div><div class=\"calc-line\">= 5% of 1,000,000</div><div class=\"calc-line\">= 50,000. Performance Fee</div><div class=\"calc-line\">= 20% of (250,000 - 50,000)</div><div class=\"calc-line\">= 20% of 200,000</div><div class=\"calc-line\">= 40,000. Total Fees</div><div class=\"calc-line\">= 20,000 + 40,000</div><div class=\"calc-line\">= 60,000.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Fees = Management Fee (2% of AUM) + Performance Fee (20% of profits above the hurdle).</div></div>",
    "scenario": ""
  },
  {
    "num": 38,
    "ch": "Chapter 8",
    "q": "What is the primary purpose of a \"Lock-up period\" in a hedge fund?",
    "opts": [
      "To prevent the manager from trading.",
      "To ensure the fund has enough time to invest capital in illiquid assets without being forced to sell them quickly due to sudden investor redemptions.",
      "To increase the management fee.",
      "To guarantee the fund’s performance."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Many hedge funds invest in strategies (like distressed debt or private equity-like assets) that take time to mature. A lock-up period protects the fund's liquidity by prohibiting withdrawals for a set time.",
    "scenario": ""
  },
  {
    "num": 39,
    "ch": "Chapter 8",
    "q": "What does \"Global Macro\" mean in hedge fund strategies?",
    "opts": [
      "Investing only in companies located in one country.",
      "Placing large, directional bets on entire country economies, currency trends, and interest rates.",
      "Only buying bonds.",
      "Investing exclusively in the energy sector."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Global Macro funds use top-down economic theory to identify imbalances in global markets (e.g., betting against a currency that is about to devalue).",
    "scenario": ""
  },
  {
    "num": 40,
    "ch": "Chapter 8",
    "q": "In Private Equity, what is the \"General Partner\" (GP)?",
    "opts": [
      "The investor providing the capital.",
      "The bank that lends the money.",
      "The fund manager who makes the investment decisions and manages the fund.",
      "The auditor."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> The GP runs the show, makes the deals, and charges the fees. The LPs (Limited Partners) are the passive investors.",
    "scenario": ""
  },
  {
    "num": 41,
    "ch": "Chapter 8",
    "q": "A hedge fund manager's portfolio value drops from $100m to $80m. The next year, it climbs back to $110m. On what amount can the manager charge a performance fee?",
    "opts": [
      "$110m",
      "$30m",
      "$10m",
      "$0m"
    ],
    "ans": 2,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 8 Q41</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> c. $10m</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">Profit above peak</div><div class=\"calc-line\">= 110m - 100m</div><div class=\"calc-line\">= 10m.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> With a High-Water Mark ($100m), the manager can only charge performance fees on the profit generated above the previous peak.</div></div>",
    "scenario": ""
  },
  {
    "num": 42,
    "ch": "Chapter 8",
    "q": "Calculate the Dividend Yield of a REIT if it trades at $1.20 per share and pays an annual dividend of $0.09.",
    "opts": [
      "5.0%",
      "7.5%",
      "10.0%",
      "12.0%"
    ],
    "ans": 1,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 8 Q42</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> b. 7.5%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">0.09 ÷ 1.20</div><div class=\"calc-line\">= 0.075</div><div class=\"calc-line\">= 7.5%</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Yield = Annual Dividend / Price.</div></div>",
    "scenario": ""
  },
  {
    "num": 43,
    "ch": "Chapter 8",
    "q": "Which of the following is an example of an \"Alternative\" asset class?",
    "opts": [
      "Large-cap public stocks.",
      "Physical commodities (like gold/oil).",
      "Treasury bonds.",
      "High-grade corporate bonds."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Stocks and bonds are \"traditional\" assets. Real estate, private equity, commodities, and hedge funds are \"alternative\" assets.",
    "scenario": ""
  },
  {
    "num": 44,
    "ch": "Chapter 8",
    "q": "A fund of hedge funds (FoF) is attractive to some investors because:",
    "opts": [
      "It has lower fees.",
      "It provides exposure to a diversified portfolio of hedge fund managers.",
      "It is guaranteed by the government.",
      "It is more liquid than a single hedge fund."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> FoFs manage manager risk by allocating capital across multiple hedge fund strategies, effectively acting as a \"diversified hedge fund portfolio.\"",
    "scenario": ""
  },
  {
    "num": 45,
    "ch": "Chapter 8",
    "q": "What is the risk of a \"Side Pocket\" in a hedge fund?",
    "opts": [
      "It increases management fees.",
      "It isolates illiquid/distressed assets from the main fund, meaning investors cannot redeem that portion of their investment until the assets are sold (which could take years).",
      "It forces the manager to buy more stocks.",
      "It lowers the performance fee."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> Side pockets protect the main fund from the volatility of one \"bad\" asset, but they effectively freeze that portion of the investor's money indefinitely.",
    "scenario": ""
  },
  {
    "num": 46,
    "ch": "Chapter 8",
    "q": "In commodities trading, what does the \"Contango\" market structure typically imply for an investor who \"rolls\" their futures contracts every month?",
    "opts": [
      "A guaranteed profit.",
      "A \"negative roll yield\" (the cost of buying the next month's contract is higher than selling the expiring one).",
      "The spot price is higher than the future price.",
      "The investor is not exposed to price risk."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In contango, future prices are higher than spot prices. When you roll your position (sell the cheap expiring contract and buy the expensive new one), you lose money over time due to this price difference.",
    "scenario": ""
  },
  {
    "num": 47,
    "ch": "Chapter 8",
    "q": "Why are REITs required to pay out a high percentage of their income as dividends?",
    "opts": [
      "To avoid corporate income tax on the distributed earnings (tax transparency).",
      "Because they have no other use for cash.",
      "Because the law prohibits them from reinvesting in property.",
      "To lower their stock price."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> The tax incentive for REITs is that they are not taxed at the corporate level if they distribute almost all of their taxable income to shareholders.",
    "scenario": ""
  },
  {
    "num": 48,
    "ch": "Chapter 8",
    "q": "Which strategy involves exploiting the spread between the price of a target company's stock and the acquiring company's stock during a M&A deal?",
    "opts": [
      "Merger Arbitrage",
      "Global Macro",
      "Short Bias",
      "Managed Futures"
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> Merger arbitrage focuses on betting that the deal will close, capturing the \"spread\" between the current price and the acquisition price.",
    "scenario": ""
  },
  {
    "num": 49,
    "ch": "Chapter 9",
    "q": "A \"Principal Protected Note\" (PPN) is generally constructed by combining:",
    "opts": [
      "A zero-coupon bond and an option.",
      "Two different stocks.",
      "A bank loan and a savings account.",
      "Two different mutual funds."
    ],
    "ans": 0,
    "expl": "<strong>Short reason:</strong> The zero-coupon bond matures at par to return the principal; the option component is funded by the \"discount\" of the bond to provide the upside potential.",
    "scenario": ""
  },
  {
    "num": 50,
    "ch": "Chapter 9",
    "q": "If you buy a \"Worst-of\" Basket ELN, what is your primary risk?",
    "opts": [
      "The risk of the best-performing stock.",
      "The risk of the worst-performing stock in the basket.",
      "The risk of the average of the stocks.",
      "The risk of the stock market index."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> In a worst-of product, your payoff is determined entirely by whichever stock performs the worst. If one stock crashes, the entire product is hit by that crash.",
    "scenario": ""
  },
  {
    "num": 51,
    "ch": "Chapter 9",
    "q": "An investor buys a structured product linked to a basket of 3 stocks. The participation rate is 80%. If the basket performs at +20%, what is the investor's return?",
    "opts": [
      "16%",
      "20%",
      "25%",
      "80%"
    ],
    "ans": 0,
    "expl": "<div class=\"calc-solution\"><div class=\"calc-kicker\">Calculation steps</div><div class=\"calc-qtitle\">Chapter 9 Q51</div><div class=\"calc-answer-pill\"><strong>Answer:</strong> a. 16%</div><div class=\"calc-grid\"><div class=\"calc-row\"><div class=\"calc-stage\">Step 1</div><div class=\"calc-working\"><div class=\"calc-line\">80% × 20%</div><div class=\"calc-line\">= 16%.</div></div></div></div><div class=\"calc-reason\"><strong>Short reason:</strong> Participation Rate * Underlying Return = Investor Return.</div></div>",
    "scenario": ""
  },
  {
    "num": 52,
    "ch": "Chapter 9",
    "q": "Why is an \"Up-and-Out\" barrier option often used in structured products?",
    "opts": [
      "To increase the cost.",
      "To make the note safer.",
      "To reduce the cost of the option by capping the upside.",
      "To ensure the stock price never moves."
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Because the option becomes worthless if the price hits the barrier, the issuer can buy it for a much lower premium, allowing them to offer a more attractive product to the investor.",
    "scenario": ""
  },
  {
    "num": 53,
    "ch": "Chapter 9",
    "q": "If a DCI (Dual Currency Investment) note returns the alternate currency at maturity, what does it mean?",
    "opts": [
      "The bank made a profit, but you didn't.",
      "The base currency depreciated against the alternate currency beyond the strike price, so you are repaid in the currency that is now worth less.",
      "You made a massive profit.",
      "You lost your principal."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> DCIs essentially involve you selling a put option. If the market moves against you (the currency weakens past the strike), the bank exercises their right to pay you in the \"weaker\" alternate currency.",
    "scenario": ""
  },
  {
    "num": 54,
    "ch": "Chapter 10",
    "q": "What is \"Maintenance Margin\" in a margin-trading account?",
    "opts": [
      "The initial amount you must deposit.",
      "The minimum equity level that must be maintained in the account to avoid a margin call.",
      "The fee charged by the broker.",
      "The amount of profit you can take."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> If your equity falls below this level, you must top up the account immediately.",
    "scenario": ""
  },
  {
    "num": 55,
    "ch": "Chapter 10",
    "q": "Mr. Tan pledges a portfolio worth $2,000,000 with an overall LV (Loanable Value) of 60%. What is his maximum credit facility limit?",
    "opts": [
      "$1,000,000",
      "$1,200,000",
      "$2,000,000",
      "$600,000"
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> $2,000,000 * 60% = $1,200,000.",
    "scenario": ""
  },
  {
    "num": 56,
    "ch": "Chapter 10",
    "q": "What is a \"Carry Trade\"?",
    "opts": [
      "Buying high-yield stocks.",
      "Borrowing in a low-interest-rate currency to invest in a higher-interest-rate currency.",
      "Selling government bonds.",
      "A type of structured note."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> It captures the \"carry\" (interest rate differential) between two currencies.",
    "scenario": ""
  },
  {
    "num": 57,
    "ch": "Chapter 10",
    "q": "If a loan is made in a currency different from the currency of the pledged collateral, what risk does the investor face?",
    "opts": [
      "Credit risk.",
      "FX risk (if the collateral currency depreciates, the LV effectively falls).",
      "Interest rate risk.",
      "Liquidity risk."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> If the collateral's currency drops in value, the bank's \"collateral value\" (in the loan currency) drops, potentially triggering a margin call even if the underlying asset price hasn't moved!",
    "scenario": ""
  },
  {
    "num": 58,
    "ch": "Chapter 10",
    "q": "Which of the 5Cs of Credit measures a borrower's overall net worth?",
    "opts": [
      "Capacity",
      "Character",
      "Capital",
      "Conditions"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> Capital is your \"net worth\" or financial cushion.",
    "scenario": ""
  },
  {
    "num": 59,
    "ch": "Chapter 10",
    "q": "If an investor's margin level falls to the \"Close-out Margin,\" what will the broker likely do?",
    "opts": [
      "Send a friendly email.",
      "Automatically liquidate the investor's positions to prevent a negative account balance.",
      "Give the investor one week to pay.",
      "Charge a lower fee."
    ],
    "ans": 1,
    "expl": "<strong>Short reason:</strong> The close-out margin is the \"emergency brake\" that prevents the broker from losing money on the account.",
    "scenario": ""
  },
  {
    "num": 60,
    "ch": "Chapter 10",
    "q": "Which asset type would typically have the LOWEST Loanable Value (LV) in a private bank's collateral scheme?",
    "opts": [
      "Cash",
      "AAA-rated government bonds",
      "Emerging market penny stocks",
      "Blue-chip stocks"
    ],
    "ans": 2,
    "expl": "<strong>Short reason:</strong> High volatility and low liquidity mean banks are very cautious, often assigning little to no loanable value to risky or speculative assets.",
    "scenario": ""
  }
];

  var currentTab = "home";
  var musicPlaying = false;
  var audioEl = null;

  function injectCSS() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function tabClass(id) {
    if (id === "home") return "t-home";
    if (id === "formulas") return "t-formulas";
    if (id === "flashcards") return "t-flash";
    if (id === "quiz") return "t-quiz";
    return "t-" + id;
  }

  function showTab(id) {
    currentTab = id;

    var contents = document.querySelectorAll(".tab-content");
    contents.forEach(function (c) {
      c.classList.remove("active");
    });

    var target = document.getElementById(id);
    if (target) target.classList.add("active");

    if (id === "formulas") {
      ensureMathJaxLoaded();
      typesetMath(target);
    }

    var buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(function (b) {
      b.classList.remove("active");
      if (b.getAttribute("data-tab") === id) b.classList.add("active");
    });

    window.scrollTo(0, 0);
  }

  function toggleAccordion(head) {
    var body = head.nextElementSibling;
    var arr = head.querySelector(".arr");

    head.classList.toggle("open");
    if (body) body.classList.toggle("open");
    if (arr) arr.textContent = head.classList.contains("open") ? "▲" : "▼";
  }

  function toggleMusic() {
    if (!audioEl) return;

    if (audioEl.paused) {
      audioEl.play()
        .then(function () {
          musicPlaying = true;
          updateMusicButtons();
        })
        .catch(function () {
          alert("Music cannot start. Please make sure focus-piano.mp3 is in the same folder.");
        });
    } else {
      audioEl.pause();
      musicPlaying = false;
      updateMusicButtons();
    }
  }

  function updateMusicButtons() {
    var text = musicPlaying ? "🎧 ⏸ Music" : "🎧 ▶ Music";
    document.querySelectorAll(".music-toggle").forEach(function (btn) {
      btn.textContent = text;
    });
  }
  // SITE-WIDE LANGUAGE TOGGLE (English / Simplified Chinese)
  var siteLanguage = "en";
  var googleTranslateScriptRequested = false;

  function setGoogleTranslateCookie(targetLang) {
    var value = targetLang === "zh-CN" ? "/en/zh-CN" : "/en/en";
    document.cookie = "googtrans=" + value + ";path=/";
    if (location.hostname) {
      document.cookie = "googtrans=" + value + ";path=/;domain=" + location.hostname;
    }
  }

  function updateLanguageToggleLabel() {
    var btn = document.getElementById("languageToggleBtn");
    if (btn) {
      btn.textContent = siteLanguage === "zh-CN" ? "🌐 English" : "🌐 中文";
    }
  }

  function applyGoogleTranslateLanguage(targetLang) {
    var combo = document.querySelector(".goog-te-combo");
    if (!combo) return false;
    combo.value = targetLang;
    combo.dispatchEvent(new Event("change", { bubbles: true }));
    hideGoogleTranslateBanner();
    return true;
  }

  function hideGoogleTranslateBanner() {
    document.documentElement.style.marginTop = "0px";
    document.body.style.top = "0px";
    document.body.style.position = "";

    [
      ".goog-te-banner-frame",
      ".goog-te-menu-frame",
      ".goog-te-ftab-frame",
      ".VIpgJd-ZVi9od-ORHb-OEVmcd",
      ".VIpgJd-ZVi9od-ORHb",
      "iframe[src*='translate.google']",
      "iframe[name*='goog']",
      "iframe[id*='goog']",
      "iframe[title='Language Translate Widget']",
      "iframe[title='Google Translate']"
    ].forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node) {
        node.style.display = "none";
        node.style.visibility = "hidden";
        node.style.height = "0";
        node.style.width = "0";
        node.style.border = "0";
      });
    });
  }

  function ensureGoogleTranslateLoaded() {
    if (window.google && window.google.translate && document.querySelector(".goog-te-combo")) return;
    if (googleTranslateScriptRequested) return;

    googleTranslateScriptRequested = true;
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({
        pageLanguage: "en",
        includedLanguages: "en,zh-CN",
        autoDisplay: false,
        multilanguagePage: true
      }, "google_translate_element");

      setTimeout(function () {
        if (siteLanguage === "zh-CN") {
          applyGoogleTranslateLanguage("zh-CN");
        }
        hideGoogleTranslateBanner();
      }, 500);
    };

    var gt = document.createElement("script");
    gt.id = "googleTranslateScript";
    gt.type = "text/javascript";
    gt.async = true;
    gt.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.head.appendChild(gt);
  }

  function toggleSiteLanguage() {
    var target = siteLanguage === "en" ? "zh-CN" : "en";
    siteLanguage = target;
    setGoogleTranslateCookie(target);
    ensureGoogleTranslateLoaded();

    var translated = applyGoogleTranslateLanguage(target);
    if (!translated) {
      setTimeout(function () { applyGoogleTranslateLanguage(target); }, 800);
      setTimeout(function () { applyGoogleTranslateLanguage(target); }, 1600);
    }
    setTimeout(hideGoogleTranslateBanner, 100);
    setTimeout(hideGoogleTranslateBanner, 800);
    setTimeout(hideGoogleTranslateBanner, 1600);
    updateLanguageToggleLabel();
  }

  setInterval(hideGoogleTranslateBanner, 1000);

  
  // MATH FORMULA RENDERING FOR THE APPENDIX A FORMULA SHEET
  var mathJaxRequested = false;

  function typesetMath(root) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise(root ? [root] : undefined).catch(function () {});
      return true;
    }
    return false;
  }

  function ensureMathJaxLoaded() {
    if (window.MathJax && window.MathJax.typesetPromise) {
      typesetMath(document.getElementById("formulas"));
      return;
    }
    if (mathJaxRequested) return;

    mathJaxRequested = true;
    window.MathJax = {
      tex: {
        inlineMath: [["\\(", "\\)"]],
        displayMath: [["\\[", "\\]"]]
      },
      chtml: {
        scale: 0.95
      },
      options: {
        skipHtmlTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      }
    };

    var mj = document.createElement("script");
    mj.id = "mathJaxScript";
    mj.async = true;
    mj.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
    mj.onload = function () {
      typesetMath(document.getElementById("formulas"));
    };
    document.head.appendChild(mj);
  }

  function createNav() {
    var nav = el("nav");

    var navTop = el("div", "nav-top");
    var langToggle = el("button", "lang-toggle-btn notranslate", "🌐 中文");
    langToggle.id = "languageToggleBtn";
    langToggle.setAttribute("translate", "no");
    langToggle.addEventListener("click", toggleSiteLanguage);
    navTop.appendChild(langToggle);

navTop.appendChild(el("div", "brand", "🎓 CACS Paper 2 – Interactive Study Guide"));

    var musicBtn = el("button", "nav-music-btn music-toggle", "🎧 ▶ Music");
    musicBtn.addEventListener("click", toggleMusic);
    navTop.appendChild(musicBtn);

    nav.appendChild(navTop);

    var tabBar = el("div", "tab-bar");

    var tabs = [{ id: "home", label: "🏠 Home" }]
      .concat(chapters.map(function (ch) {
        return { id: ch.id, label: "Ch " + ch.id.replace("ch", "") + " – " + ch.topic };
      }))
      .concat([
        { id: "formulas", label: "🧮 Formula Sheet" },
        { id: "flashcards", label: "🃏 Flashcards" },
        { id: "quiz", label: "📝 Quiz" }
      ]);

    tabs.forEach(function (t) {
      var btn = el("button", "tab-btn " + tabClass(t.id), t.label);
      btn.setAttribute("data-tab", t.id);
      if (t.id === "home") btn.classList.add("active");
      btn.addEventListener("click", function () {
        showTab(t.id);
      });
      tabBar.appendChild(btn);
    });

    nav.appendChild(tabBar);

    audioEl = document.createElement("audio");
    audioEl.loop = true;
    audioEl.preload = "none";
    audioEl.src = "focus-piano.mp3";
    audioEl.addEventListener("play", function () {
      musicPlaying = true;
      updateMusicButtons();
    });
    audioEl.addEventListener("pause", function () {
      musicPlaying = false;
      updateMusicButtons();
    });
    nav.appendChild(audioEl);

    return nav;
  }

  function createHome() {
    var section = el("section", "tab-content active");
    section.id = "home";

    var hero = el("div", "home-hero");

    var top = el("div", "top-strip-card team-strip-card notranslate");
    top.setAttribute("translate", "no");
    top.innerHTML = `
      <div class="strip-label">DESIGNED BY</div>
      <div class="strip-title">GROUP 2</div>
      <div class="team-members">
        <span>ALLURI KANISH</span>
        <span>LIEW YAN XUAN</span>
        <span>NICOL ANAK ROLAND NGABONG</span>
        <span>RAJKUMAR RHENIUS</span>
      </div>
    `;
    hero.appendChild(top);

    var music = el("div", "top-strip-card music-strip-card focus-music-card");
    music.innerHTML = `
      <div class="music-strip-left">
      <div class="strip-label"><span>FOCUS</span> MUSIC</div>
      <div class="strip-title joyful-title">Soft piano for calm revision ☕</div>
      <div class="strip-subtext">
        A calm study rhythm to keep your mind clear and your revision steady.
      </div>
    </div>

    <div class="music-strip-right">
      <button class="music-btn music-toggle" type="button">▶ Play music</button>
    </div>
`;
hero.appendChild(music);

    var main = el("div", "neutral-main-grid");

    var intro = el("div", "hero-intro-card");
    intro.innerHTML = `
      <div class="hero-chip">Paper 2 Revision Hub</div>
      <h1>CACS Paper 2 Interactive Study Guide</h1>
      <p class="hero-sub">
        A structured revision website covering macroeconomics, portfolio management,
        FX, fixed income, equity, funds, alternatives, derivatives, structured products,
        and credit/leverage.
      </p>
      <div class="hero-actions">
        <button class="hero-btn primary" data-go="ch1">Start Studying</button>
        <button class="hero-btn secondary" data-go="flashcards">Open Flashcards</button>
        <button class="hero-btn secondary" data-go="quiz">Try Quiz</button>
      </div>
    `;
    main.appendChild(intro);

    var tools = el("div", "hero-tools-card");
    tools.innerHTML = `
      <h2>Quick Tools</h2>
      <p>Jump directly to the revision activity you need.</p>
      <div class="clean-stats">
        <div class="hero-stat" data-go="ch1">
          <span class="stat-icon">📚</span>
          <span><strong>Chapter Notes</strong><small>Read concise exam-focused notes</small></span>
        </div>
        <div class="hero-stat" data-go="flashcards">
          <span class="stat-icon">🃏</span>
          <span><strong>Flashcards</strong><small>Revise definitions and product mechanics</small></span>
        </div>
        <div class="hero-stat" data-go="quiz">
          <span class="stat-icon">📝</span>
          <span><strong>Quiz Practice</strong><small>Test exam-style understanding</small></span>
        </div>
      </div>
    `;
    main.appendChild(tools);

    hero.appendChild(main);
    section.appendChild(hero);

    var chapterCard = el("div", "card");
    chapterCard.innerHTML = "<h2>📚 Study Chapters</h2><p>Choose a chapter to revise. Each chapter page only shows its own content.</p>";

    var grid = el("div", "ch-grid");
    chapters.forEach(function (ch) {
      var card = el("button", "ch-card");
      card.innerHTML =
        '<h3><span class="ch-emoji">' + ch.emoji + '</span><span>' + ch.short + " – " + ch.topic + '</span></h3>' +
        "<p>" + ch.cardDesc + "</p>";

      card.addEventListener("click", function () {
        showTab(ch.id);
      });

      grid.appendChild(card);
    });


    var formulaCard = el("button", "ch-card");
    formulaCard.innerHTML =
      '<h3><span class="ch-emoji">🧮</span><span>Formula Sheet</span></h3>' +
      "<p>Appendix A formulae sheet with 67 formulas rendered in proper mathematical notation.</p>";
    formulaCard.addEventListener("click", function () {
      showTab("formulas");
    });
    grid.appendChild(formulaCard);

    var flashCard = el("button", "ch-card");
    flashCard.innerHTML =
      '<h3><span class="ch-emoji">🃏</span><span>Flashcards</span></h3>' +
      "<p>Flip cards to test key definitions and concepts from all chapters.</p>";
    flashCard.addEventListener("click", function () {
      showTab("flashcards");
    });
    grid.appendChild(flashCard);

    var quizCard = el("button", "ch-card");
    quizCard.innerHTML =
      '<h3><span class="ch-emoji">📝</span><span>Practice Quiz (60 Qs)</span></h3>' +
      "<p>60 new practice questions with answers, short reasons, and calculation workings where applicable.</p>";

      quizCard.addEventListener("click", function () {
      showTab("quiz");
    });
    grid.appendChild(quizCard);

    chapterCard.appendChild(grid);
    section.appendChild(chapterCard);

    var facts = el("div", "card");
    facts.innerHTML = `
      <h2>🎯 Paper 2 Exam Focus</h2>
      <table class="tbl">
        <tr><th>Area</th><th>What to Remember</th></tr>
        <tr><td>Macroeconomics</td><td>Policy tools, indicators, Impossible Trinity, investor biases</td></tr>
        <tr><td>Products</td><td>Mechanics, risks, suitability, payoff behaviour</td></tr>
        <tr><td>Calculations</td><td>Return, beta, FX quote, bond price/yield logic, margin and leverage</td></tr>
        <tr><td>Exam Strategy</td><td>Identify the product, identify the risk, then choose the most suitable answer</td></tr>
      </table>
    `;
    section.appendChild(facts);

    section.querySelectorAll("[data-go]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showTab(btn.getAttribute("data-go"));
      });
    });

    section.querySelectorAll(".music-toggle").forEach(function (btn) {
      btn.addEventListener("click", toggleMusic);
    });

    return section;
  }


  function createEndChapterQuiz(chapter) {
    var questions = appendixQuizData.filter(function (q) {
      return q.ch === chapter.short;
    });

    var wrap = el("div", "chapter-end-quiz card");
    if (!questions.length) return wrap;

    var safeId = chapter.id + "EndQuiz";
    var chapterNumber = parseInt(String(chapter.short).replace("Chapter ", ""), 10);
    var nextStudyText = chapterNumber < 10
      ? "Practice the key " + chapter.short + " sample questions before moving to Chapter " + (chapterNumber + 1) + "."
      : "Practice the key Chapter 10 sample questions to complete your Paper 2 revision set.";
    var coverageText = "These " + questions.length + " questions cover " + chapter.topic.toLowerCase() + ", with short reasons and calculation steps where applicable.";

    wrap.innerHTML = `
      <div class="quiz-hero">
        <h2>📝 ${chapter.short} Quiz — ${questions.length} Questions</h2>
        <p>${nextStudyText}</p>
      </div>

      <div class="chapter-quiz-intro" id="${safeId}Intro">
        <p>${coverageText}</p>
        <div class="chapter-quiz-start">
          <button class="qbtn" id="${safeId}Start">🚀 Start ${chapter.short} Quiz</button>
        </div>
      </div>

      <div class="chapter-quiz-session" id="${safeId}Session">
        <div class="q-progress"><div class="q-fill" id="${safeId}Fill" style="width:0%"></div></div>
        <div id="${safeId}Cards"></div>
        <div class="quiz-score" id="${safeId}Score"></div>
      </div>
    `;

    var introBox = wrap.querySelector("#" + safeId + "Intro");
    var sessionBox = wrap.querySelector("#" + safeId + "Session");
    var cardsBox = wrap.querySelector("#" + safeId + "Cards");
    var scoreBox = wrap.querySelector("#" + safeId + "Score");
    var startBtn = wrap.querySelector("#" + safeId + "Start");

    var current = 0;
    var score = 0;
    var answered = {};
    var hasStarted = false;

    function render() {
      cardsBox.innerHTML = "";
      questions.forEach(function (q, idx) {
        var card = el("div", "q-card" + (idx === current ? " active" : ""));
        card.innerHTML = `
          <div class="q-num">${chapter.short} • Question ${idx + 1} of ${questions.length}</div>
          ${q.scenario ? `<div class="q-scenario"><div class="q-scenario-title">Case scenario</div>${q.scenario}</div>` : ""}
          <div class="q-text">${q.q}</div>
          <div class="opts">
            ${q.opts.map(function (o, i) {
              return `
                <button class="opt" data-eq="${idx}" data-eopt="${i}">
                  <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                  <span class="opt-text">${o}</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="expl">${q.expl}</div>
          <div style="margin-top:14px;">
            <button class="qbtn" style="background:#8d7f9f;color:#fffaf2;" data-enext="${idx}">
              ${idx === questions.length - 1 ? "See Results" : "Next Question"}
            </button>
          </div>
        `;
        cardsBox.appendChild(card);
      });
      updateProgress();
      attachEvents();
    }

    function startQuiz() {
      current = 0;
      score = 0;
      answered = {};
      hasStarted = true;
      introBox.style.display = "none";
      sessionBox.style.display = "block";
      cardsBox.style.display = "block";
      scoreBox.style.display = "none";
      render();
      wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function updateProgress() {
      var pct = hasStarted ? ((current + 1) / questions.length) * 100 : 0;
      var fill = wrap.querySelector("#" + safeId + "Fill");
      if (fill) fill.style.width = pct + "%";
    }

    function attachEvents() {
      wrap.querySelectorAll(".opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var qIndex = parseInt(btn.getAttribute("data-eq"), 10);
          var optIndex = parseInt(btn.getAttribute("data-eopt"), 10);
          if (answered[qIndex]) return;
          answered[qIndex] = true;
          var q = questions[qIndex];
          var card = btn.closest(".q-card");
          var opts = card.querySelectorAll(".opt");
          var expl = card.querySelector(".expl");
          opts.forEach(function (o, i) {
            o.classList.add("locked");
            if (i === q.ans) o.classList.add("show-correct");
          });
          if (optIndex === q.ans) {
            btn.classList.remove("show-correct");
            btn.classList.add("correct");
            score++;
          } else {
            btn.classList.add("wrong");
          }
          expl.classList.add("show");
          ensureMathJaxLoaded();
          typesetMath(expl);
        });
      });

      wrap.querySelectorAll("[data-enext]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (current < questions.length - 1) {
            current++;
            wrap.querySelectorAll(".q-card").forEach(function (c) { c.classList.remove("active"); });
            wrap.querySelectorAll(".q-card")[current].classList.add("active");
            updateProgress();
            wrap.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            showScore();
          }
        });
      });
    }

    function showScore() {
      cardsBox.style.display = "none";
      scoreBox.style.display = "block";
      var pct = Math.round((score / questions.length) * 100);
      scoreBox.innerHTML = `
        <h2>${score}/${questions.length}</h2>
        <p>Your score for ${chapter.short}: <strong>${pct}%</strong></p>
        <p>${pct >= 70 ? "✅ Good attempt. Continue to the next chapter." : "📌 Review the short reasons and calculation steps, then try again."}</p>
        <button class="qbtn" id="${safeId}Restart" style="background:#fffdf7;color:#5a4032;">Restart ${chapter.short} Quiz</button>
      `;
      wrap.querySelector("#" + safeId + "Restart").addEventListener("click", function () {
        startQuiz();
      });
    }

    startBtn.addEventListener("click", startQuiz);
    updateProgress();
    return wrap;
  }

  function createChapter(chapter) {
    var section = el("section", "tab-content");
    section.id = chapter.id;

    var header = el("div", "ch-header");
    header.innerHTML = `
      <h2>${chapter.emoji} ${chapter.short}: ${chapter.title}</h2>
      <p>${chapter.subtitle}</p>
    `;
    section.appendChild(header);

    chapter.sections.forEach(function (s) {
      var acc = el("div", "acc");

      var head = el("div", "acc-head");
      head.innerHTML = `<span>${s.title}</span><span class="arr">▼</span>`;
      head.addEventListener("click", function () {
        toggleAccordion(head);
      });

      var body = el("div", "acc-body", s.html);

      acc.appendChild(head);
      acc.appendChild(body);
      section.appendChild(acc);
    });

    section.appendChild(createEndChapterQuiz(chapter));

    var reminder = el("div", "card");
    reminder.innerHTML = `
      <h3>✅ ${chapter.short} Exam Reminder</h3>
      <p>Focus on product mechanics, client suitability, risk implications, and how the concept affects investment decision-making.</p>
    `;
    section.appendChild(reminder);

    return section;
  }


  function createFormulaSheet() {
    var section = el("section", "tab-content");
    section.id = "formulas";

    var rowsHtml = formulaSheetRows.map(function (row) {
      var notesHtml = row.notes ? '<div class="formula-notes">' + row.notes + '</div>' : '';
      return `
        <tr>
          <td class="formula-number">${row.no}</td>
          <td class="formula-entry">
            <div class="formula-entry-title">${row.title}</div>
            <div class="formula-math notranslate" translate="no">${row.formula}</div>
            ${notesHtml}
          </td>
        </tr>
      `;
    }).join("");

    section.innerHTML = `
      <div class="quiz-hero formula-hero">
        <h2>🧮 Formula Sheet</h2>
        <p>Appendix A formulae arranged in a clean two-column table, with mathematical expressions rendered through MathJax.</p>
      </div>
      <div class="card formula-sheet-card">
        <p class="formula-sheet-intro">This sheet follows the order of the CACS Paper 2 Appendix A Formulae Sheet: No. 1 to No. 67.</p>
        <div class="formula-sheet-wrap">
          <table class="formula-sheet-table">
            <thead>
              <tr><th class="formula-number">No.</th><th>Formula Sheet Entry</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        <p class="formula-source-note">The formula notation and sequence are aligned to Appendix A of the CACS Paper 2 Study Guide.</p>
      </div>
    `;

    return section;
  }

  function createFlashcards() {
    var section = el("section", "tab-content");
    section.id = "flashcards";

    section.innerHTML = `
      <div class="quiz-hero">
        <h2>🃏 Flashcards</h2>
        <p>Click each card to flip between question and answer.</p>
      </div>
      <div class="fc-controls">
        <button class="fc-btn" id="shuffleCards">Shuffle Cards</button>
        <button class="fc-btn" id="resetCards">Reset Cards</button>
      </div>
    `;

    var grid = el("div", "fc-grid");
    flashCards.forEach(function (card, i) {
      var fc = el("div", "fc");
      fc.innerHTML = `
        <div class="fc-inner">
          <div class="fc-front">
            <span class="fc-num">${i + 1}</span>
            ${card[0]}
          </div>
          <div class="fc-back">
            <span class="fc-num">${i + 1}</span>
            ${card[1]}
          </div>
        </div>
      `;
      fc.addEventListener("click", function () {
        fc.classList.toggle("flipped");
      });
      grid.appendChild(fc);
    });

    section.appendChild(grid);

    setTimeout(function () {
      var reset = document.getElementById("resetCards");
      if (reset) {
        reset.addEventListener("click", function () {
          document.querySelectorAll(".fc").forEach(function (c) {
            c.classList.remove("flipped");
          });
        });
      }

      var shuffle = document.getElementById("shuffleCards");
      if (shuffle) {
        shuffle.addEventListener("click", function () {
          var cards = Array.from(grid.children);
          cards.sort(function () {
            return Math.random() - 0.5;
          });
          cards.forEach(function (c) {
            c.classList.remove("flipped");
            grid.appendChild(c);
          });
        });
      }
    }, 0);

    return section;
  }

  function createQuiz() {
    var section = el("section", "tab-content");
    section.id = "quiz";

    section.innerHTML = `
      <div class="quiz-hero">
        <h2>📝 Practice Quiz — 2 Sets × 60 Questions</h2>
        <p>Choose a question set first, then start in chapter order or shuffle the selected set.</p>
        <div class="q-progress"><div class="q-fill" id="qFill" style="width:0%"></div></div>
      </div>

      <div class="card quiz-mode-box" id="quizModeBox">
        <p>Select one 60-question practice set. Explanations are shown after each answer.</p>
        <div class="quiz-mode-actions" style="margin-bottom:14px;">
          <button class="qbtn" id="selectQuizSet1" style="background:#8d7f9f;">📘 Set 1 — 60 Questions</button>
          <button class="qbtn" id="selectQuizSet2" style="background:#7f9fc4;">📗 Set 2 — 60 Questions</button>
        </div>
        <div id="quizStartModePanel" style="display:none;">
          <p id="selectedQuizSetLabel" style="font-weight:800;color:#5f5149;margin-bottom:12px;"></p>
          <div class="quiz-mode-actions">
            <button class="qbtn" id="startChapterOrderQuiz" style="background:#8d7f9f;">📚 Start in Chapter Order</button>
            <button class="qbtn" id="startShuffleQuiz" style="background:#7f9fc4;">🔀 Shuffle Selected 60 Questions</button>
          </div>
        </div>
      </div>

      <div id="quizCards" style="display:none;"></div>
      <div class="quiz-score" id="quizScore"></div>
    `;

    var quizCards = section.querySelector("#quizCards");
    var scoreBox = section.querySelector("#quizScore");
    var modeBox = section.querySelector("#quizModeBox");
    var startModePanel = section.querySelector("#quizStartModePanel");
    var selectedSetLabel = section.querySelector("#selectedQuizSetLabel");
    var set1Btn = section.querySelector("#selectQuizSet1");
    var set2Btn = section.querySelector("#selectQuizSet2");
    var quizSets = {
      set1: { label: "Set 1", data: practiceQuizData },
      set2: { label: "Set 2", data: practiceQuizSet2Data }
    };
    var selectedQuizSetId = "set1";
    var activeQuizData = quizSets[selectedQuizSetId].data.slice();

    var score = 0;
    var current = 0;
    var answered = {};

    function shuffleArray(arr) {
      var copy = arr.slice();
      for (var i = copy.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
      }
      return copy;
    }

    function getSelectedQuizSet() {
      return quizSets[selectedQuizSetId] || quizSets.set1;
    }

    function selectQuizSet(setId) {
      if (!quizSets[setId]) return;
      selectedQuizSetId = setId;
      var selectedSet = getSelectedQuizSet();
      selectedSetLabel.textContent = selectedSet.label + " selected. Choose how you want to start.";
      startModePanel.style.display = "block";
      set1Btn.style.boxShadow = setId === "set1" ? "0 0 0 3px rgba(255,255,255,.8),0 10px 22px rgba(88,83,132,.22)" : "";
      set2Btn.style.boxShadow = setId === "set2" ? "0 0 0 3px rgba(255,255,255,.8),0 10px 22px rgba(88,83,132,.22)" : "";
    }

    function resetQuizMenu() {
      scoreBox.style.display = "none";
      quizCards.style.display = "none";
      modeBox.style.display = "block";
      startModePanel.style.display = "none";
      selectedSetLabel.textContent = "";
      set1Btn.style.boxShadow = "";
      set2Btn.style.boxShadow = "";
      current = 0;
      score = 0;
      answered = {};
      updateProgress();
      window.scrollTo(0, 0);
    }

    function startQuiz(mode) {
      var selectedSet = getSelectedQuizSet();
      activeQuizData = mode === "shuffle" ? shuffleArray(selectedSet.data) : selectedSet.data.slice();
      score = 0;
      current = 0;
      answered = {};
      modeBox.style.display = "none";
      quizCards.style.display = "block";
      scoreBox.style.display = "none";
      renderQuiz();
      window.scrollTo(0, 0);
    }

    function renderQuiz() {
      quizCards.innerHTML = "";

      activeQuizData.forEach(function (q, idx) {
        var card = el("div", "q-card" + (idx === current ? " active" : ""));
        card.innerHTML = `
          <div class="q-num">${q.ch} • Question ${idx + 1} of ${activeQuizData.length}</div>
          ${q.scenario ? `<div class="q-scenario"><div class="q-scenario-title">Case scenario</div>${q.scenario}</div>` : ""}
          <div class="q-text">${q.q}</div>
          <div class="opts">
            ${q.opts.map(function (o, i) {
              return `
                <button class="opt" data-q="${idx}" data-opt="${i}">
                  <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                  <span class="opt-text">${o}</span>
                </button>
              `;
            }).join("")}
          </div>
          <div class="expl">${q.expl}</div>
          <div style="margin-top:14px;">
            <button class="qbtn" style="background:#8d7f9f;color:#fffaf2;" data-next="${idx}">
              ${idx === activeQuizData.length - 1 ? "See Results" : "Next Question"}
            </button>
          </div>
        `;
        quizCards.appendChild(card);
      });

      updateProgress();
      attachQuizEvents();
    }

    function updateProgress() {
      var pct = quizCards.style.display === "none" ? 0 : ((current + 1) / activeQuizData.length) * 100;
      var fill = section.querySelector("#qFill");
      if (fill) fill.style.width = pct + "%";
    }

    function attachQuizEvents() {
      section.querySelectorAll(".opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var qIndex = parseInt(btn.getAttribute("data-q"), 10);
          var optIndex = parseInt(btn.getAttribute("data-opt"), 10);

          if (answered[qIndex]) return;
          answered[qIndex] = true;

          var q = activeQuizData[qIndex];
          var card = btn.closest(".q-card");
          var opts = card.querySelectorAll(".opt");
          var expl = card.querySelector(".expl");

          opts.forEach(function (o, i) {
            o.classList.add("locked");
            if (i === q.ans) o.classList.add("show-correct");
          });

          if (optIndex === q.ans) {
            btn.classList.remove("show-correct");
            btn.classList.add("correct");
            score++;
          } else {
            btn.classList.add("wrong");
          }

          expl.classList.add("show");
          ensureMathJaxLoaded();
          typesetMath(expl);
        });
      });

      section.querySelectorAll("[data-next]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (current < activeQuizData.length - 1) {
            current++;
            section.querySelectorAll(".q-card").forEach(function (c) {
              c.classList.remove("active");
            });
            section.querySelectorAll(".q-card")[current].classList.add("active");
            updateProgress();
            window.scrollTo(0, 0);
          } else {
            showScore();
          }
        });
      });
    }

    function showScore() {
      quizCards.style.display = "none";
      scoreBox.style.display = "block";
      var selectedSet = getSelectedQuizSet();
      var pct = Math.round((score / activeQuizData.length) * 100);
      scoreBox.innerHTML = `
        <h2>${score}/${activeQuizData.length}</h2>
        <p>${selectedSet.label} score: <strong>${pct}%</strong></p>
        <p>${pct >= 70 ? "✅ Good attempt. You are ready to review weaker topics." : "📌 Review the explanations and try again."}</p>
        <button class="qbtn" id="restartChapterOrderQuiz" style="background:#fffdf7;color:#5a4032;">Restart Selected Set in Chapter Order</button>
        <button class="qbtn" id="restartShuffleQuiz" style="background:#fffdf7;color:#5a4032;">Shuffle Selected Set Again</button>
        <button class="qbtn" id="backToQuizMenu" style="background:#fffdf7;color:#5a4032;">Back to Quiz Menu</button>
      `;
      section.querySelector("#restartChapterOrderQuiz").addEventListener("click", function () {
        startQuiz("chapter");
      });
      section.querySelector("#restartShuffleQuiz").addEventListener("click", function () {
        startQuiz("shuffle");
      });
      section.querySelector("#backToQuizMenu").addEventListener("click", resetQuizMenu);
    }

    set1Btn.addEventListener("click", function () {
      selectQuizSet("set1");
    });
    set2Btn.addEventListener("click", function () {
      selectQuizSet("set2");
    });
    section.querySelector("#startChapterOrderQuiz").addEventListener("click", function () {
      startQuiz("chapter");
    });
    section.querySelector("#startShuffleQuiz").addEventListener("click", function () {
      startQuiz("shuffle");
    });

    updateProgress();
    return section;
  }


  function buildApp() {
    setMeta();
    injectCSS();

    document.body.innerHTML = "";

    var gt = document.createElement("div");
    gt.id = "google_translate_element";
    gt.className = "notranslate";
    gt.setAttribute("translate", "no");
    document.body.appendChild(gt);

    document.body.appendChild(createNav());
    document.body.appendChild(createHome());

    chapters.forEach(function (ch) {
      document.body.appendChild(createChapter(ch));
    });

    document.body.appendChild(createFormulaSheet());
    document.body.appendChild(createFlashcards());
    document.body.appendChild(createQuiz());

    updateMusicButtons();
    ensureGoogleTranslateLoaded();
    updateLanguageToggleLabel();
    ensureMathJaxLoaded();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildApp);
  } else {
    buildApp();
  }
})();
