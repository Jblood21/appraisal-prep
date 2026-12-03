(function(){var s=document.createElement("style");s.setAttribute("data-apt","1");s.textContent=".lrg-appraisal{\n  --lrg-bg:#FEFFFB;--lrg-surface:#F1F6F6;--lrg-line:#D3E0E0;\n  --lrg-ink:#0B1114;--lrg-ink-2:#3F4A4E;--lrg-ink-3:#5F6B70;\n  --lrg-accent:#328081;--lrg-accent-hover:#286667;--lrg-accent-on-dark:#C9AE7C;--lrg-dark:#040709;\n  --lrg-success:#1F6B45;--lrg-danger:#B3261E;--lrg-info:#24566B;--lrg-focus:#1F4F50;--lrg-focus-on-dark:#FFFFFF;\n  --fin-accent:#3D4852;--fin-surface:#EEF0F2;--lrg-control-border:#6B717C;--lrg-on-accent:#FFFFFF;--lrg-warn:#8A5A00;--lrg-warn-surface:#FBF4E6;\n  --font-display:Montserrat,\"Avenir Next\",\"Segoe UI\",system-ui,-apple-system,\"Helvetica Neue\",sans-serif;\n  --font-body:Montserrat,\"Avenir Next\",\"Segoe UI\",system-ui,-apple-system,\"Helvetica Neue\",sans-serif;\n  --font-serif:\"Cormorant Garamond\",Cormorant,Georgia,\"Times New Roman\",serif;\n  --fs-display:clamp(2.1rem,6vw,3.5rem);--fs-h2:clamp(1.6rem,3.4vw,2.25rem);--fs-h3:1.25rem;--fs-body:1.0625rem;--fs-small:.9375rem;--fs-label:.8125rem;\n  --sp-1:4px;--sp-2:8px;--sp-3:12px;--sp-4:16px;--sp-5:24px;--sp-6:32px;--sp-7:48px;--sp-8:72px;--page-max:1120px;--tap-min:44px;\n  --r-sm:4px;--r-md:6px;--r-lg:10px;--r-pill:999px;\n  --shadow-1:0 1px 2px rgba(22,25,31,.06),0 1px 3px rgba(22,25,31,.08);--shadow-2:0 8px 24px rgba(22,25,31,.10);\n  --ease-out:cubic-bezier(.2,.7,.2,1);--dur-press:120ms;--dur-fast:180ms;--dur-base:240ms;--dur-reveal:420ms;\n  font-family:var(--font-body);font-size:var(--fs-body);line-height:1.55;color:var(--lrg-ink);background:var(--lrg-bg);\n  -webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent;text-align:left;\n  -webkit-font-smoothing:antialiased\n}\n@media (prefers-reduced-motion:reduce){.lrg-appraisal{--dur-press:.01ms;--dur-fast:.01ms;--dur-base:.01ms;--dur-reveal:.01ms}}\n@media (prefers-contrast:more){.lrg-appraisal{--lrg-ink-3:#4A505B;--lrg-line:#8A8578;--lrg-control-border:#4A505B}}\n.lrg-appraisal *,.lrg-appraisal *::before,.lrg-appraisal *::after{box-sizing:border-box}\n.lrg-appraisal [hidden]{display:none!important}\n.lrg-appraisal .sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.lrg-appraisal .skip:focus{position:static!important;width:auto;height:auto;clip:auto;display:block;padding:var(--sp-3);background:var(--lrg-ink);color:var(--lrg-on-accent)}\n.lrg-appraisal .wrap{max-width:var(--page-max);margin:0 auto;padding:0 max(var(--sp-4),env(safe-area-inset-left))}\n.lrg-appraisal h1,.lrg-appraisal h2,.lrg-appraisal h3,.lrg-appraisal h4{color:var(--lrg-ink);font-family:var(--font-display);font-weight:600;line-height:1.15;margin:0 0 var(--sp-3);letter-spacing:-.01em}\n.lrg-appraisal h1{font-size:var(--fs-display);letter-spacing:-.02em;line-height:1.06}\n.lrg-appraisal h2{font-size:var(--fs-h2)}\n.lrg-appraisal h3{font-size:var(--fs-h3)}\n.lrg-appraisal h4{font-size:1.125rem}\n.lrg-appraisal p{margin:0 0 var(--sp-3)}\n.lrg-appraisal a{color:var(--lrg-accent);text-underline-offset:3px}\n.lrg-appraisal [tabindex=\"-1\"]:focus{outline:none}\n.lrg-appraisal :focus-visible{outline:2px solid var(--lrg-focus);outline-offset:2px}\n.lrg-appraisal .small{font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .why{font-size:var(--fs-small);color:var(--lrg-ink-2);margin:0 0 var(--sp-2)}\n.lrg-appraisal .lead{font-size:1.1875rem;line-height:1.55;color:var(--lrg-ink-2);max-width:60ch}\n.lrg-appraisal .leave{font-size:var(--fs-small);color:var(--lrg-ink-2);margin:0 0 var(--sp-4)}\n.lrg-appraisal .lab{font-family:var(--font-body);font-size:var(--fs-label);font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--lrg-accent);margin:0 0 var(--sp-2)}\n.lrg-appraisal .lab.sm{color:var(--lrg-ink-2);margin:var(--sp-5) 0 var(--sp-1)}\n.lrg-appraisal .top{border-bottom:1px solid var(--lrg-line);background:var(--lrg-bg)}\n.lrg-appraisal .top .wrap{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-2) var(--sp-4);flex-wrap:wrap;padding-top:var(--sp-2);padding-bottom:var(--sp-1)}\n.lrg-appraisal .hb{display:flex;align-items:center;gap:var(--sp-4);min-width:0}\n.lrg-appraisal .brand{display:flex;align-items:center;gap:var(--sp-3);background:none;border:0;padding:var(--sp-1) 0;min-height:var(--tap-min);cursor:pointer;color:var(--lrg-ink);font:inherit;text-align:left;touch-action:manipulation;min-width:0}\n.lrg-appraisal .brand .bt{display:flex;flex-direction:column;min-width:0}\n.lrg-appraisal .brand .bn{font-family:var(--font-display);font-weight:600;font-size:1.2rem;line-height:1.1}\n.lrg-appraisal .brand .bs{font-size:var(--fs-label);color:var(--lrg-ink-2);letter-spacing:.1em;text-transform:uppercase;margin-top:2px}\n.lrg-appraisal .face{width:44px;height:44px;border-radius:50%;object-fit:cover;flex:none;background:var(--lrg-surface)}\n.lrg-appraisal .face.mono,.lrg-appraisal .ph.mono{display:inline-grid;place-items:center;border:1.5px solid var(--lrg-accent);color:var(--lrg-accent);font-family:var(--font-display);font-weight:600;font-size:1rem;background:var(--lrg-bg)}\n.lrg-appraisal .logo{height:32px;width:auto;max-width:150px;display:block;padding-left:var(--sp-4);border-left:1px solid var(--lrg-line)}\n.lrg-appraisal .top nav{margin-left:auto}\n.lrg-appraisal .top nav ul{display:flex;gap:0;list-style:none;margin:0;padding:0;flex-wrap:wrap}\n.lrg-appraisal .nv{min-height:var(--tap-min);padding:0 var(--sp-3);background:none;border:0;border-bottom:2px solid transparent;font:inherit;font-size:var(--fs-small);color:var(--lrg-ink);cursor:pointer;touch-action:manipulation;transition:background var(--dur-press) var(--ease-out)}\n.lrg-appraisal .nv.cur{border-bottom-color:var(--lrg-accent);font-weight:700}\n@media (hover:hover) and (pointer:fine){.lrg-appraisal .nv:hover{background:var(--lrg-surface)}}\n.lrg-appraisal main{padding-top:var(--sp-5);padding-bottom:var(--sp-7);min-height:60vh}\n.lrg-appraisal .view>*{animation:aptIn var(--dur-base) var(--ease-out) both}\n@keyframes aptIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@media (prefers-reduced-motion:reduce){.lrg-appraisal .view>*{animation:none}}\n.lrg-appraisal .btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-2);min-height:52px;min-width:var(--tap-min);padding:0 var(--sp-5);border-radius:var(--r-sm);border:1.5px solid var(--lrg-ink);background:transparent;color:var(--lrg-ink);font:600 1.0625rem var(--font-body);cursor:pointer;touch-action:manipulation;transition:transform var(--dur-press) var(--ease-out),background var(--dur-fast) var(--ease-out);text-decoration:none;user-select:none;-webkit-user-select:none}\n.lrg-appraisal .btn.pri{background:var(--lrg-accent);border-color:var(--lrg-accent);color:var(--lrg-on-accent)}\n.lrg-appraisal .btn:active{transform:scale(.98)}\n.lrg-appraisal .btn:disabled{opacity:.55;cursor:not-allowed}\n@media (hover:hover) and (pointer:fine){.lrg-appraisal .btn.pri:hover{background:var(--lrg-accent-hover)}\n.lrg-appraisal .btn.sec:hover{background:var(--lrg-surface)}}\n.lrg-appraisal .btn.pri:focus-visible{box-shadow:0 0 0 2px var(--lrg-bg),0 0 0 4px var(--lrg-focus);outline:none}\n.lrg-appraisal .btn.busy{position:relative;color:transparent}\n.lrg-appraisal .btn.busy::after{content:\"\";position:absolute;width:18px;height:18px;border:2px solid var(--lrg-on-accent);border-top-color:transparent;border-radius:50%;animation:aptSpin .7s linear infinite}\n.lrg-appraisal .btn.sec.busy::after{border-color:var(--lrg-ink);border-top-color:transparent}\n@keyframes aptSpin{to{transform:rotate(360deg)}}\n.lrg-appraisal .lnk{background:none;border:0;padding:0 var(--sp-2);min-height:var(--tap-min);font:inherit;color:var(--lrg-accent);text-decoration:underline;text-underline-offset:3px;cursor:pointer;touch-action:manipulation}\n.lrg-appraisal .lnk.arm{color:var(--lrg-danger);font-weight:700}\n.lrg-appraisal .rowbtn{display:flex;gap:var(--sp-3);flex-wrap:wrap;align-items:center;margin:var(--sp-3) 0}\n.lrg-appraisal .fileb{position:relative;overflow:hidden}\n.lrg-appraisal .fileb input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;font-size:0}\n.lrg-appraisal .fileb:focus-within{outline:2px solid var(--lrg-focus);outline-offset:2px}\n.lrg-appraisal .hero{display:grid;gap:var(--sp-5);padding:var(--sp-4) 0 var(--sp-5);align-items:center}\n.lrg-appraisal .hero-txt h1{margin-bottom:var(--sp-4)}\n.lrg-appraisal .hero-art{margin:0}\n.lrg-appraisal .hero-art.photo img{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover;border-radius:var(--r-md)}\n.lrg-appraisal .hero-plan{background:var(--lrg-surface);border-radius:var(--r-md);padding:0;aspect-ratio:2/1}\n.lrg-appraisal .hero-art figcaption{font-size:var(--fs-small);color:var(--lrg-ink-2);margin-top:var(--sp-2)}\n@media (min-width:900px){.lrg-appraisal .hero{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:var(--sp-7);padding:var(--sp-6) 0 var(--sp-6)}}\n.lrg-appraisal .choices{display:grid;gap:var(--sp-4);margin:var(--sp-5) 0 var(--sp-4)}\n@media (min-width:700px){.lrg-appraisal .choices{grid-template-columns:1fr 1fr;gap:var(--sp-5)}}\n.lrg-appraisal .choice{background:var(--lrg-bg);border:1px solid var(--lrg-line);border-radius:var(--r-md);box-shadow:var(--shadow-1);padding:var(--sp-5);display:flex;flex-direction:column;align-items:flex-start}\n.lrg-appraisal .choice h2{margin-bottom:var(--sp-2)}\n.lrg-appraisal .choice p{max-width:44ch}\n.lrg-appraisal .choice .meta{font-size:var(--fs-small);color:var(--lrg-ink-2);margin-bottom:var(--sp-4);margin-top:auto;padding-top:var(--sp-2)}\n.lrg-appraisal .datenote{max-width:68ch;margin:var(--sp-5) 0 var(--sp-6);padding-left:var(--sp-4);border-left:3px solid var(--lrg-accent);color:var(--lrg-ink-2)}\n.lrg-appraisal .blk{margin:0 0 var(--sp-6)}\n.lrg-appraisal .blk>h3{border-bottom:1px solid var(--lrg-line);padding-bottom:var(--sp-2);margin-top:var(--sp-5)}\n.lrg-appraisal .getlist{background:var(--lrg-surface);margin-left:calc(-1*var(--sp-4));margin-right:calc(-1*var(--sp-4));padding:var(--sp-6) var(--sp-4)}\n.lrg-appraisal .getlist dl{display:grid;gap:var(--sp-4);margin:0}\n.lrg-appraisal .getlist dt{font-family:var(--font-display);font-weight:600;font-size:1.25rem;margin-bottom:var(--sp-1)}\n.lrg-appraisal .getlist dd{margin:0;color:var(--lrg-ink-2);max-width:42ch}\n@media (min-width:800px){.lrg-appraisal .getlist dl{grid-template-columns:repeat(3,1fr);gap:var(--sp-6)}\n.lrg-appraisal .getlist{margin-left:0;margin-right:0;padding:var(--sp-6);border-radius:var(--r-md)}}\n.lrg-appraisal details.more{border:1px solid var(--lrg-line);border-radius:var(--r-md);padding:0 var(--sp-4);margin-top:var(--sp-4)}\n.lrg-appraisal details.more summary{min-height:var(--tap-min);display:flex;align-items:center;cursor:pointer;font-weight:700}\n.lrg-appraisal ul.plain{margin:0 0 var(--sp-3);padding-left:1.2em}\n.lrg-appraisal ul.plain li{margin-bottom:var(--sp-2)}\n.lrg-appraisal .datebox{background:var(--lrg-surface);border-radius:var(--r-md);padding:var(--sp-4) var(--sp-5);margin:0 0 var(--sp-5)}\n.lrg-appraisal .datebox h3{margin-bottom:var(--sp-2)}\n.lrg-appraisal .plan{position:relative;width:100%;aspect-ratio:2/1}\n.lrg-appraisal .plansvg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.lrg-appraisal .plansvg .hatch{stroke:var(--lrg-line);stroke-width:1.2}\n.lrg-appraisal .plansvg .ln{fill:none;stroke:var(--lrg-ink);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}\n.lrg-appraisal .plansvg .ground{stroke-width:2.2}\n.lrg-appraisal .plansvg .fp{fill:var(--lrg-accent);opacity:0;transition:opacity var(--dur-reveal) var(--ease-out)}\n.lrg-appraisal .rg.todo .ln,.lrg-appraisal .rg.skip .ln{stroke:var(--lrg-ink-3);stroke-dasharray:5 4}\n.lrg-appraisal .rg.opt .ln{stroke:var(--lrg-ink-3);stroke-dasharray:2 5;opacity:.75}\n.lrg-appraisal .rg.ghost .ln{stroke:var(--lrg-line);stroke-dasharray:2 5}\n.lrg-appraisal .rg.doing .ln{stroke:var(--lrg-ink)}\n.lrg-appraisal .rg.doing .fp{opacity:.1}\n.lrg-appraisal .rg.cur .ln{stroke:var(--lrg-accent);stroke-width:2.4}\n.lrg-appraisal .rg.cur .fp{opacity:.14}\n.lrg-appraisal .rg.done .ln{stroke:var(--lrg-ink)}\n.lrg-appraisal .rg.done .fp{opacity:.26}\n.lrg-appraisal .pr{position:absolute;min-width:var(--tap-min);min-height:var(--tap-min);background:transparent;border:0;padding:0;margin:0;cursor:pointer;touch-action:manipulation;color:var(--lrg-ink);font:inherit;text-align:left}\n.lrg-appraisal .pr.static{pointer-events:none;min-width:0;min-height:0}\n.lrg-appraisal .pr .pn{position:absolute;left:4px;top:4px;width:22px;height:22px;border-radius:50%;border:1.5px solid var(--lrg-ink);background:var(--lrg-bg);display:grid;place-items:center;font-size:.75rem;font-weight:700;line-height:1;transition:background var(--dur-fast) var(--ease-out),color var(--dur-fast)}\n.lrg-appraisal .pr .pl{position:absolute;left:3px;bottom:3px;font-size:.75rem;font-weight:700;line-height:1.15;background:rgba(255,255,255,.92);padding:1px 4px;border-radius:3px;max-width:calc(100% - 6px)}\n.lrg-appraisal .pr.done .pn{background:var(--lrg-accent);border-color:var(--lrg-accent);color:var(--lrg-on-accent)}\n.lrg-appraisal .pr.cur .pn{background:var(--lrg-ink);color:var(--lrg-on-accent)}\n.lrg-appraisal .pr.doing .pn{border-color:var(--lrg-accent);border-width:2.5px}\n.lrg-appraisal .pr.opt .pn,.lrg-appraisal .pr.skip .pn{border-style:dashed;border-color:var(--lrg-ink-3);color:var(--lrg-ink-2)}\n.lrg-appraisal .pr.cur .pl{background:var(--lrg-ink);color:var(--lrg-on-accent)}\n.lrg-appraisal .pr:focus-visible{outline:2px solid var(--lrg-focus);outline-offset:-2px;border-radius:3px}\n.lrg-appraisal .plan[data-plan=seller] .pr[data-room=issues] .pl,.lrg-appraisal .plan[data-plan=buyer] .pr[data-room=out] .pl{left:50%;transform:translateX(-50%);bottom:6px}\n.lrg-appraisal .plan[data-plan=seller] .pr[data-room=issues] .pn,.lrg-appraisal .plan[data-plan=buyer] .pr[data-room=out] .pn{left:calc(50% - 11px);top:14px}\n.lrg-appraisal .plan[data-plan=seller] .pr[data-room=sys] .pl{left:auto;right:calc(100% + 2px);bottom:auto;top:10px;white-space:nowrap}\n.lrg-appraisal .plan[data-plan=seller] .pr[data-room=sys] .pn{left:auto;right:auto;left:50%;margin-left:-11px;top:auto;bottom:2px}\n.lrg-appraisal .plan[data-plan=seller] .pr[data-room=site] .pl{left:2px;max-width:none}\n.lrg-appraisal .plan[data-plan=buyer] .pr[data-room=bath] .pl{left:1px;padding:1px 3px}\n.lrg-appraisal .hero-plan .pr[style*=\"left:50%\"] .pl,.lrg-appraisal .hero-plan .pr:nth-child(4) .pl{left:50%;transform:translateX(-50%);bottom:6px}\n.lrg-appraisal .hero-plan .pr:nth-child(4) .pn{left:calc(50% - 11px);top:14px}\n.lrg-appraisal .wiz{display:grid;gap:var(--sp-4);grid-template-columns:minmax(0,1fr)}\n.lrg-appraisal .wz-plan{background:var(--lrg-surface);border-radius:var(--r-md);padding:var(--sp-3) var(--sp-3) var(--sp-2)}\n.lrg-appraisal .plan-hd{display:flex;justify-content:space-between;align-items:baseline;gap:var(--sp-3);margin-bottom:var(--sp-1)}\n.lrg-appraisal .plan-hd .lab{margin:0}\n.lrg-appraisal .plan-hd .pc{font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .plan-hd b{font-family:var(--font-display);font-size:1.25rem;color:var(--lrg-ink)}\n.lrg-appraisal .plan-note{font-size:var(--fs-label);color:var(--lrg-ink-2);margin:var(--sp-1) 0 0}\n@media (min-width:900px){.lrg-appraisal .wiz{grid-template-columns:minmax(300px,400px) minmax(0,1fr);gap:var(--sp-7)}\n.lrg-appraisal .wz-plan{position:sticky;top:var(--sp-4);align-self:start;padding:var(--sp-4)}}\n@media (max-width:899px){.lrg-appraisal .wz-plan .plan-note{display:none}\n.lrg-appraisal .wz-plan{padding:var(--sp-2) var(--sp-2) var(--sp-1)}}\n.lrg-appraisal .stepbody{max-width:760px;padding-top:var(--sp-1)}\n.lrg-appraisal .stepbody.solo{max-width:820px;padding-top:var(--sp-4)}\n.lrg-appraisal .stephd h2{font-size:clamp(1.75rem,4.4vw,2.5rem);margin-bottom:var(--sp-2)}\n.lrg-appraisal .segs{display:flex;gap:4px;margin:0 0 var(--sp-3)}\n.lrg-appraisal .segs i{flex:1;height:6px;border-radius:3px;background:var(--lrg-line);transition:background var(--dur-base) var(--ease-out)}\n.lrg-appraisal .segs i.part{background:var(--lrg-ink-3)}\n.lrg-appraisal .segs i.full{background:var(--lrg-accent)}\n.lrg-appraisal .segs i.here{box-shadow:0 0 0 2px var(--lrg-bg),0 0 0 3.5px var(--lrg-ink)}\n.lrg-appraisal .bar{height:6px;background:var(--lrg-line);border-radius:3px;overflow:hidden;margin:var(--sp-2) 0 var(--sp-4)}\n.lrg-appraisal .bar i{display:block;height:100%;background:var(--lrg-accent);width:0;transition:width var(--dur-base) var(--ease-out)}\n.lrg-appraisal .bar-act{position:sticky;bottom:0;display:flex;gap:var(--sp-3);align-items:center;justify-content:space-between;flex-wrap:wrap;padding:var(--sp-3) 0 max(var(--sp-3),env(safe-area-inset-bottom));background:var(--lrg-bg);border-top:1px solid var(--lrg-line);margin-top:var(--sp-5);z-index:5}\n.lrg-appraisal .skiprow{display:flex;justify-content:space-between;align-items:center;gap:var(--sp-3);flex-wrap:wrap}\n.lrg-appraisal .sv{font-size:var(--fs-small);color:var(--lrg-ink-2);margin-top:var(--sp-2)}\n.lrg-appraisal .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:var(--sp-3);margin:var(--sp-4) 0}\n.lrg-appraisal .tiles4{grid-template-columns:repeat(2,1fr)}\n@media (min-width:600px){.lrg-appraisal .tiles4{grid-template-columns:repeat(4,1fr)}}\n.lrg-appraisal .tile{border-top:2px solid var(--lrg-ink);padding:var(--sp-2) 0}\n.lrg-appraisal .tile b{display:block;font-family:var(--font-display);font-size:2.25rem;line-height:1.05;font-weight:600}\n.lrg-appraisal .tile span{font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .g{display:grid;grid-template-columns:1fr;gap:0 var(--sp-4)}\n@media (min-width:600px){.lrg-appraisal .g{grid-template-columns:repeat(2,1fr)}}\n.lrg-appraisal .f{margin:0 0 var(--sp-4);min-width:0}\n.lrg-appraisal .g.g3,.lrg-appraisal .g.g4{grid-template-columns:1fr}\n@media (min-width:600px){.lrg-appraisal .g.g3{grid-template-columns:2fr 1fr 1fr}.lrg-appraisal .g.g4{grid-template-columns:repeat(4,1fr)}}\n.lrg-appraisal .g>.f{display:flex;flex-direction:column}\n.lrg-appraisal .g>.f>.inl,.lrg-appraisal .g>.f>select,.lrg-appraisal .g>.f>textarea{margin-top:auto}\n.lrg-appraisal .lb,.lrg-appraisal legend{display:block;font-weight:700;margin-bottom:var(--sp-1);padding:0}\n.lrg-appraisal .opt{font-weight:400;color:var(--lrg-ink-2);font-size:var(--fs-small)}\n.lrg-appraisal fieldset.grp{border:0;margin:0;padding:0;min-width:0}\n.lrg-appraisal input[type=text],.lrg-appraisal input[type=email],.lrg-appraisal input[type=tel],.lrg-appraisal select,.lrg-appraisal textarea{width:100%;min-height:52px;padding:var(--sp-2) var(--sp-3);font:inherit;font-size:1.0625rem;color:var(--lrg-ink);background:var(--lrg-bg);border:1.5px solid var(--lrg-control-border);border-radius:var(--r-sm);appearance:none;-webkit-appearance:none;touch-action:manipulation}\n.lrg-appraisal select{background-image:linear-gradient(45deg,transparent 50%,var(--lrg-ink-2) 50%),linear-gradient(135deg,var(--lrg-ink-2) 50%,transparent 50%);background-position:calc(100% - 20px) 23px,calc(100% - 15px) 23px;background-size:5px 5px;background-repeat:no-repeat;padding-right:40px}\n.lrg-appraisal textarea{min-height:88px;resize:vertical}\n.lrg-appraisal input:focus,.lrg-appraisal select:focus,.lrg-appraisal textarea:focus{border-color:var(--lrg-focus);outline:2px solid var(--lrg-focus);outline-offset:1px}\n.lrg-appraisal input:disabled{background:var(--lrg-surface);color:var(--lrg-ink-2)}\n.lrg-appraisal .inl{display:flex;align-items:center;gap:var(--sp-2)}\n.lrg-appraisal .unit{color:var(--lrg-ink-2);white-space:nowrap}\n.lrg-appraisal .dk,.lrg-appraisal .chip{display:inline-flex;align-items:center;gap:var(--sp-2);min-height:var(--tap-min);cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}\n.lrg-appraisal .dk{font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal input[type=checkbox],.lrg-appraisal input[type=radio]{width:24px;height:24px;accent-color:var(--lrg-accent);margin:0;flex:none}\n.lrg-appraisal .soft{font-size:var(--fs-small);color:var(--lrg-danger);min-height:0;margin-top:var(--sp-1)}\n.lrg-appraisal .soft:empty{display:none}\n.lrg-appraisal .seg{display:flex;flex-wrap:wrap;gap:var(--sp-2)}\n.lrg-appraisal .sg{position:relative}\n.lrg-appraisal .sg input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}\n.lrg-appraisal .sg span{display:inline-flex;align-items:center;justify-content:center;min-height:50px;min-width:var(--tap-min);padding:0 var(--sp-5);border:1.5px solid var(--lrg-control-border);border-radius:var(--r-sm);background:var(--lrg-bg);transition:background var(--dur-press) var(--ease-out)}\n.lrg-appraisal .sg input:checked+span{background:var(--lrg-ink);color:var(--lrg-on-accent);border-color:var(--lrg-ink);font-weight:700}\n.lrg-appraisal .sg input:focus-visible+span{outline:2px solid var(--lrg-focus);outline-offset:2px}\n.lrg-appraisal .chips{display:flex;flex-wrap:wrap;gap:var(--sp-2)}\n.lrg-appraisal .chips.col{flex-direction:column}\n.lrg-appraisal .chip{border:1.5px solid var(--lrg-line);border-radius:var(--r-sm);padding:var(--sp-2) var(--sp-3);min-height:48px;background:var(--lrg-bg);transition:background var(--dur-fast) var(--ease-out)}\n.lrg-appraisal .chip:has(input:checked){background:var(--lrg-surface);border-color:var(--lrg-accent)}\n.lrg-appraisal .chip.wide{width:100%}\n.lrg-appraisal .chip.chk{margin:var(--sp-2) 0;align-items:flex-start}\n.lrg-appraisal .callout{background:var(--lrg-surface);border-left:3px solid var(--lrg-accent);border-radius:var(--r-sm);padding:var(--sp-3) var(--sp-4);margin:var(--sp-4) 0}\n.lrg-appraisal .callout.ok{border-left-color:var(--lrg-success)}\n.lrg-appraisal .callout ul{margin:var(--sp-2) 0;padding-left:1.2em}\n.lrg-appraisal .rcard{border:1px solid var(--lrg-line);border-radius:var(--r-md);padding:var(--sp-4);margin:0 0 var(--sp-4);background:var(--lrg-bg)}\n.lrg-appraisal .rhd{display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--sp-2)}\n.lrg-appraisal .proof{background:var(--lrg-surface);border-radius:var(--r-sm);padding:var(--sp-3) var(--sp-4);margin:var(--sp-3) 0}\n.lrg-appraisal .proof .ph{font-size:var(--fs-label);font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--lrg-ink-2);margin-bottom:var(--sp-2)}\n.lrg-appraisal .qt{border:1px solid var(--lrg-line);border-radius:var(--r-md);margin:0 0 var(--sp-2);padding:0 var(--sp-3)}\n.lrg-appraisal .qt.on{border-color:var(--lrg-accent)}\n.lrg-appraisal .qt .chip{border:0;padding:0}\n.lrg-appraisal .qb{padding:var(--sp-2) 0}\n.lrg-appraisal .sub{border-top:1px solid var(--lrg-line);padding-top:var(--sp-3);margin-top:var(--sp-3)}\n.docrow{border-bottom:1px solid var(--lrg-line);padding:var(--sp-3) 0}\n.docrow .ask{display:block;font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .fh,.lrg-appraisal .eho{font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .pcount{font-weight:700;margin-bottom:var(--sp-2)}\n.lrg-appraisal .results h2{font-size:clamp(1.9rem,5vw,2.75rem)}\n.lrg-appraisal .rs-top{display:grid;gap:var(--sp-4);align-items:center;margin:var(--sp-4) 0 var(--sp-2)}\n@media (min-width:700px){.lrg-appraisal .rs-top{grid-template-columns:260px 1fr;gap:var(--sp-6)}}\n.lrg-appraisal .sheets{position:relative;height:190px;width:100%;max-width:260px;margin:0 auto var(--sp-2)}\n.lrg-appraisal .sheet{position:absolute;left:0;right:0;top:0;height:170px;background:var(--lrg-bg);border:1px solid var(--lrg-control-border);border-radius:var(--r-sm);padding:var(--sp-3) var(--sp-4);box-shadow:var(--shadow-2);transform:var(--t);animation:sheetIn var(--dur-reveal) var(--ease-out) both;animation-delay:var(--d)}\n.lrg-appraisal .sheet b{display:block;font-family:var(--font-display);font-size:1rem;margin-bottom:var(--sp-1)}\n.lrg-appraisal .sheet .ad{display:block;font-size:var(--fs-label);color:var(--lrg-ink-2);margin-bottom:var(--sp-2)}\n.lrg-appraisal .sheet .sl{display:block;height:6px;background:var(--lrg-line);border-radius:3px;margin:var(--sp-2) 0}\n.lrg-appraisal .sheet .sl.s{width:60%}\n.lrg-appraisal .sheet.s3{--t:translate(14px,14px) rotate(5deg);--d:0ms}\n.lrg-appraisal .sheet.s2{--t:translate(6px,7px) rotate(2deg);--d:110ms}\n.lrg-appraisal .sheet.s1{--t:rotate(-1deg);--d:220ms;border-color:var(--lrg-ink)}\n@keyframes sheetIn{from{opacity:0;transform:translateY(30px) rotate(0)}to{opacity:1;transform:var(--t)}}\n@media (prefers-reduced-motion:reduce){.lrg-appraisal .sheet{animation:none}}\n.lrg-appraisal .nexts{list-style:none;margin:0;padding:0;counter-reset:nx}\n.lrg-appraisal .nexts>li{counter-increment:nx;display:grid;grid-template-columns:44px minmax(0,1fr);gap:var(--sp-3);padding:var(--sp-4) 0;border-top:1px solid var(--lrg-line)}\n.lrg-appraisal .nexts>li::before{content:counter(nx);font-family:var(--font-display);font-size:2.5rem;line-height:1;color:var(--lrg-accent);font-weight:600}\n.lrg-appraisal .nx h4{margin-bottom:var(--sp-1)}\n.lrg-appraisal .nx p{color:var(--lrg-ink-2);max-width:56ch}\n.docs{list-style:none;margin:0 0 var(--sp-3);padding:0}\n.lrg-appraisal .dr{padding:var(--sp-3) 0;border-top:1px solid var(--lrg-line);display:grid;gap:var(--sp-1)}\n.lrg-appraisal .dr h4{margin-bottom:2px}\n.lrg-appraisal .dr p{margin:0;color:var(--lrg-ink-2);font-size:var(--fs-small);max-width:60ch}\n.lrg-appraisal .dr .rowbtn .btn{min-height:46px;padding:0 var(--sp-4);font-size:1rem}\n.lrg-appraisal .golist{list-style:none;padding:0}\n.lrg-appraisal .golist li{margin:0}\n.lrg-appraisal .addrow{display:flex;gap:var(--sp-3);align-items:flex-end;flex-wrap:wrap}\n.lrg-appraisal .addrow .f{flex:1;min-width:200px;margin:0}\n.lrg-appraisal .hlist{list-style:none;margin:var(--sp-4) 0;padding:0}\n.lrg-appraisal .hrow{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-3);border-bottom:1px solid var(--lrg-line)}\n.lrg-appraisal .hmain{flex:1;text-align:left;background:none;border:0;min-height:60px;font:inherit;cursor:pointer;display:flex;flex-direction:column;justify-content:center;touch-action:manipulation}\n.lrg-appraisal .hmain span{font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .tri{padding:var(--sp-4) 0;border-top:1px solid var(--lrg-line)}\n.lrg-appraisal .tri .tt{margin-bottom:var(--sp-3)}\n.lrg-appraisal .tri .tt strong{font-size:1.125rem}\n.lrg-appraisal .tri .why{display:block;margin-top:2px}\n.lrg-appraisal .tri3{flex-wrap:nowrap}\n.lrg-appraisal .tri3 .sg{flex:1}\n.lrg-appraisal .tri3 .sg span{width:100%;min-height:54px;padding:0 var(--sp-2)}\n.lrg-appraisal .tri3 .t-w input:checked+span{background:var(--lrg-warn);border-color:var(--lrg-warn)}\n.lrg-appraisal .tri3 .t-p input:checked+span{background:var(--lrg-danger);border-color:var(--lrg-danger)}\n.lrg-appraisal .tri3 .t-g input:checked+span{background:var(--lrg-success);border-color:var(--lrg-success)} .lrg-appraisal .tri3 .t-u input:checked+span{background:#5b6470;border-color:#5b6470} .lrg-appraisal .tri3 .sg span{font-size:.9rem;line-height:1.15;text-align:center} @media (max-width:560px){.lrg-appraisal .tri3{flex-wrap:wrap}.lrg-appraisal .tri3 .sg{flex:1 1 46%}} .lrg-appraisal .tiles5{grid-template-columns:repeat(2,1fr)} @media (min-width:600px){.lrg-appraisal .tiles5{grid-template-columns:repeat(5,1fr)}}\n.lrg-appraisal .soft-track .bar{margin-top:0}\n.lrg-appraisal .tbl{overflow-x:auto}\n.lrg-appraisal .tbl table{border-collapse:collapse;width:100%;min-width:560px}\n.lrg-appraisal .tbl th,.lrg-appraisal .tbl td{border-bottom:1px solid var(--lrg-line);padding:var(--sp-2) var(--sp-3);text-align:left}\n.lrg-appraisal .financing-section{background:var(--fin-surface);border-radius:var(--r-md);padding:var(--sp-5);margin-top:var(--sp-4)}\n.lrg-appraisal .financing-section .lcard{display:flex;flex-wrap:wrap;gap:var(--sp-3) var(--sp-5);justify-content:space-between;border-bottom:2px solid var(--fin-accent);padding-bottom:var(--sp-3);margin-bottom:var(--sp-4)}\n.lrg-appraisal .lname{display:block;font-family:var(--font-display);font-size:1.35rem;font-weight:600}\n.lrg-appraisal .lsub{display:block;font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .lcon{display:flex;flex-direction:column;gap:2px}\n.lrg-appraisal .lcon a{color:var(--fin-accent);min-height:var(--tap-min);display:inline-flex;align-items:center}\n.lrg-appraisal .financing-section .chip{background:var(--lrg-bg)}\n.lrg-appraisal textarea[readonly]{background:var(--lrg-surface)}\n.lrg-appraisal .foot{border-top:1px solid var(--lrg-line);background:var(--lrg-surface);padding:var(--sp-5) 0 max(var(--sp-5),env(safe-area-inset-bottom))}\n.lrg-appraisal .acard{display:flex;gap:var(--sp-4);align-items:flex-start;margin-bottom:var(--sp-3)}\n.lrg-appraisal .acard .ph{border-radius:50%;object-fit:cover;width:56px;height:56px;flex:none}\n.lrg-appraisal .acard .ac{display:flex;gap:var(--sp-4);flex-wrap:wrap}\n.lrg-appraisal .acard .ac{gap:0 var(--sp-4)}\n.lrg-appraisal .acard a{min-height:var(--tap-min);display:inline-flex;align-items:center}\n.lrg-appraisal .toast{position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translate(-50%,20px);background:var(--lrg-ink);color:var(--lrg-on-accent);padding:var(--sp-3) var(--sp-5);border-radius:var(--r-sm);opacity:0;pointer-events:none;transition:opacity var(--dur-fast),transform var(--dur-fast);z-index:60;max-width:90vw}\n.lrg-appraisal .toast.on{opacity:1;transform:translate(-50%,0)}\n.lrg-appraisal .ov{position:fixed;inset:0;background:rgba(22,25,31,.55);z-index:50;display:flex;align-items:stretch;justify-content:center;padding:max(var(--sp-3),env(safe-area-inset-top)) var(--sp-3) var(--sp-3)}\n.lrg-appraisal .ovbox{background:var(--lrg-bg);border-radius:var(--r-md);width:min(900px,100%);display:flex;flex-direction:column;overflow:hidden}\n.lrg-appraisal .ovbar{display:flex;justify-content:space-between;align-items:center;gap:var(--sp-3);flex-wrap:wrap;padding:var(--sp-3) var(--sp-4);border-bottom:1px solid var(--lrg-line)}\n.lrg-appraisal .ovbody{overflow:auto;padding:var(--sp-4);-webkit-overflow-scrolling:touch;overscroll-behavior:contain}\nhtml.apt-lock,html.apt-lock body{overflow:hidden}\n.lrg-appraisal .draftbar{background:var(--lrg-warn-surface);color:var(--lrg-ink);border-bottom:1px solid var(--lrg-line);font-size:var(--fs-small);padding:var(--sp-2) 0}\n.lrg-appraisal .gate{border:1px solid var(--lrg-warn);background:var(--lrg-warn-surface);border-radius:var(--r-md);padding:var(--sp-3) var(--sp-4);margin:0 0 var(--sp-4)}\n.doc table.shell{width:100%;border-collapse:collapse}\n.doc .shell>thead>tr>td,.doc .shell>tfoot>tr>td,.doc .shell>tbody>tr>td{padding:0;border:0}\n.doc .dh{display:flex;justify-content:space-between;border-bottom:1px solid #ccc;padding:0 0 6px;font-size:9pt}\n.doc .dl{font-size:8pt;font-style:italic;color:#444;padding:4px 0 10px}\n.doc .dfoot{font-size:7.5pt;color:#444;border-top:1px solid #ccc;padding-top:6px;margin-top:10px}\n.doc h1{font-family:Georgia,\"Times New Roman\",serif;font-size:20pt;margin:12px 0 4px}\n.doc h2{font-family:Georgia,serif;font-size:13pt;margin:16px 0 6px;border-bottom:1.5px solid #7A5C2E;display:inline-block;padding-right:18px}\n.doc h3{font-size:10pt;margin:10px 0 4px}\n.doc p{font-size:9.5pt;margin:0 0 6px;color:#333}\n.doc .dsub{color:#444}\n.doc .dbox{background:#f4f1ec;padding:8px 10px;border-radius:3px;color:#16191F}\n.doc dl.kv{display:grid;gap:6px 14px;margin:6px 0}\n.doc dl.kv.c1{grid-template-columns:1fr}\n.doc dl.kv.c2{grid-template-columns:1fr 1fr}\n.doc dl.kv.c3{grid-template-columns:repeat(3,1fr)}\n.doc dl.kv.c4{grid-template-columns:repeat(4,1fr)}\n.doc .fbar{background:#34383e;color:#fff;font:700 10pt Arial,Helvetica,sans-serif;padding:4px 8px 4px 12px;margin:14px 0 8px;border-left:5px solid #328081;break-after:avoid}\n.doc .fsub{font:700 9.5pt Arial,Helvetica,sans-serif;border-bottom:1px solid #16191F;margin:10px 0 6px;padding-bottom:2px;break-after:avoid}\n.doc .fnote{font-style:italic;color:#444;font-size:8.5pt;margin:4px 0}\n.doc dl.fg{display:grid;gap:3px 18px;margin:4px 0}\n.doc dl.fg.c1{grid-template-columns:1fr}.doc dl.fg.c2{grid-template-columns:1fr 1fr}\n.doc dl.fg>div{display:grid;grid-template-columns:46% 1fr;gap:0 6px;font-size:9pt}\n.doc dl.fg.c1>div{grid-template-columns:34% 1fr}\n.doc dl.fg dt{font-weight:700;font-size:8.5pt}.doc dl.fg dd{margin:0;font-weight:400}\n.doc ul.fyn{list-style:none;padding:0;margin:4px 0}\n.doc ul.fyn li{display:grid;grid-template-columns:56% 34px 34px 1fr;gap:4px;align-items:center;font-size:8.5pt;margin:3px 0}\n.doc ul.fyn li.fh span{font-weight:700;font-size:7.5pt}\n.doc ul.fyn .bx{display:inline-block;width:10px;height:10px;border:1px solid #16191F;line-height:9px;font-size:9px;text-align:center}\n.doc tr.grp td{background:#969696;color:#fff;font-weight:700;font-size:8pt}\n.doc dt{font-size:7.5pt;color:#444}\n.doc dd{margin:0;font-size:9.5pt;font-weight:600;overflow-wrap:anywhere}\n.doc table.dt{width:100%;border-collapse:collapse;margin:6px 0 10px;font-size:8.5pt}\n.doc .dt th{background:#f4f1ec;text-align:left;padding:4px 5px;font-size:8pt}\n.doc .dt td{padding:4px 5px;border-bottom:1px solid #ddd;vertical-align:top;overflow-wrap:anywhere}\n.doc .dt tr{break-inside:avoid}\n.doc ul.dc{list-style:none;padding:0;margin:4px 0 8px}\n.doc .dc li{display:flex;gap:8px;font-size:9.5pt;padding:2px 0;break-inside:avoid}\n.doc .bx{flex:none;width:11px;height:11px;border:1.2px solid #16191F;display:inline-block;font-size:9px;line-height:9px;text-align:center;margin-top:2px}\n.doc .sig{display:flex;gap:4%;margin:28px 0 10px}\n.doc .sig div{flex:1;font-size:7.5pt;color:#444}\n.doc .sig span{display:block;border-bottom:1px solid #16191F;height:24px;margin-bottom:3px}\n.doc .pbk{break-after:page;height:0}\n.doc{color:#16191F}\n.apt-print{display:none}\n@media print{@page{margin:16mm}\nbody.apt-printing>*:not(.apt-print){display:none!important}\nbody.apt-printing .apt-print{display:block!important;background:#fff;color:#000}\nbody.apt-printing .apt-print *{box-shadow:none!important;text-shadow:none!important;transform:none!important;animation:none!important}\nhtml.apt-lock,html.apt-lock body{overflow:visible}}\n@media (max-width:480px){.lrg-appraisal .btn{width:100%}\n.lrg-appraisal .rowbtn .btn{flex:1 1 100%}\n.docs .rowbtn .btn{flex:1 1 auto;width:auto}\n.lrg-appraisal .bar-act .btn{width:auto;flex:1;padding:0 var(--sp-3)}\n.lrg-appraisal .bar-act .btn.sec{flex:0 0 96px}\n.lrg-appraisal .tbl table{min-width:480px}\n.lrg-appraisal .logo{max-width:110px;padding-left:var(--sp-3)}\n.lrg-appraisal .nv{padding:0 var(--sp-2)}\n.lrg-appraisal .choice{padding:var(--sp-4)}\n.lrg-appraisal .choice .btn{width:100%}}\n.lrg-appraisal .dbody{padding:var(--sp-2) 0 var(--sp-3)}\n.lrg-appraisal details.more{margin-top:var(--sp-3)}\n.lrg-appraisal .is-results .bar-act{position:static;border-top:0;padding-top:0}\n.lrg-appraisal .hero-plan .rg .ln{stroke:var(--lrg-ink);stroke-dasharray:none}\n.lrg-appraisal .hero-plan .rg .fp{opacity:.07}\n.lrg-appraisal .hero-art:not(.photo){background:var(--lrg-surface);border-radius:var(--r-md);padding:var(--sp-4) var(--sp-4) var(--sp-3)}\n.lrg-appraisal .hero-art:not(.photo) .hero-plan{background:transparent}\n@media (min-width:900px){.lrg-appraisal .hero{grid-template-columns:minmax(0,.95fr) minmax(0,1.1fr)}\n.lrg-appraisal .hero-art:not(.photo){padding:var(--sp-5) var(--sp-5) var(--sp-4)}}\n\n/* LRG Collective look: near-black header, teal accent, gold highlight, pill buttons, uppercase spaced nav */\n.lrg-appraisal .top{background:var(--lrg-dark);border-bottom:0}\n.lrg-appraisal .top .nv{color:#fff;text-transform:uppercase;letter-spacing:.09em;font-weight:500;font-size:.8125rem}\n.lrg-appraisal .top .nv.cur{font-weight:600;color:var(--lrg-accent-on-dark);border-bottom-color:var(--lrg-accent-on-dark)}\n@media (hover:hover) and (pointer:fine){.lrg-appraisal .top .nv:hover{color:var(--lrg-accent-on-dark);background:transparent}}\n.lrg-appraisal .top .brand,.lrg-appraisal .top .brand *{color:#fff}\n.lrg-appraisal .top a{color:#fff}\n.lrg-appraisal .top :focus-visible{outline:2px solid #fff;outline-offset:2px;box-shadow:none}\n.lrg-appraisal h1{font-weight:300;text-transform:uppercase;letter-spacing:.02em;line-height:1.12}\n.lrg-appraisal h2,.lrg-appraisal h3{font-weight:500}\n.lrg-appraisal .lab{letter-spacing:.14em;font-weight:600}\n.lrg-appraisal .btn{border-radius:var(--r-pill);font-weight:600;letter-spacing:.04em;text-transform:uppercase;font-size:.9375rem}\n.lrg-appraisal .btn.sec{border-color:var(--lrg-accent);color:var(--lrg-accent)}\n.lrg-appraisal .btn.pri{border-color:var(--lrg-accent)}\n.lrg-appraisal .choice{border-top:3px solid var(--lrg-accent)}\n.lrg-appraisal .draftbar{background:var(--lrg-dark);color:var(--lrg-accent-on-dark);border-bottom:1px solid #1d2a2d}\n\n/* second pass: no eyebrows, no intro text, hero as dark band */\n.lrg-appraisal .lab:not(.sm){display:none}\n.lrg-appraisal .why.lead,.lrg-appraisal .hero-txt .why{display:none}\n.lrg-appraisal .hero{background:var(--lrg-dark);color:#fff;border-radius:var(--r-lg);padding:var(--sp-7) var(--sp-5);margin-top:var(--sp-4);text-align:center;justify-items:center}\n.lrg-appraisal .hero h1{color:#fff;font-weight:300}\n.lrg-appraisal .hero p{color:rgba(255,255,255,.86);max-width:52ch;margin-left:auto;margin-right:auto}\n.lrg-appraisal .hero-art{display:none}\n.lrg-appraisal .choices{margin-top:var(--sp-5)}\n.lrg-appraisal .choice{box-shadow:none;border:1px solid var(--lrg-line);border-top:3px solid var(--lrg-accent)}\n.lrg-appraisal .choice h2{font-weight:400;text-transform:uppercase;letter-spacing:.04em;font-size:1.375rem}\n.lrg-appraisal .callout{display:none}\n.lrg-appraisal .hero{grid-template-columns:1fr!important}\n.lrg-appraisal .hero h1{font-size:clamp(1.9rem,4.6vw,3rem)}\n.lrg-appraisal .top .face.mono{background:transparent!important;border-color:var(--lrg-accent-on-dark)!important;color:var(--lrg-accent-on-dark)!important}\n.lrg-appraisal .top .xx{background:transparent;border-color:var(--lrg-accent-on-dark);color:var(--lrg-accent-on-dark)}\n\n/* step list replaces the house sketch */\n.lrg-appraisal .wz-plan{background:var(--lrg-bg);border:1px solid var(--lrg-line);border-radius:var(--r-lg);padding:var(--sp-4) var(--sp-4) var(--sp-2)}\n.lrg-appraisal .ptitle{font-size:.8125rem;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:var(--lrg-ink-2)}\n.lrg-appraisal .plan-hd{align-items:center;margin-bottom:var(--sp-2)}\n.lrg-appraisal .plan-hd b{font-weight:300;font-size:1.75rem;color:var(--lrg-accent)}\n.lrg-appraisal .pbar{height:3px;background:var(--lrg-line);border-radius:2px;margin:0 0 var(--sp-3);overflow:hidden}\n.lrg-appraisal .pbar i{display:block;height:100%;background:var(--lrg-accent);transition:width var(--dur-reveal) var(--ease-out)}\n.lrg-appraisal .plan.nav{position:static;width:auto;aspect-ratio:auto}\n.lrg-appraisal .steplist{list-style:none;margin:0;padding:0}\n.lrg-appraisal .steplist .optlab{font-size:.75rem;letter-spacing:.12em;text-transform:uppercase;color:var(--lrg-ink-3);padding:var(--sp-3) 0 var(--sp-1);border-top:1px solid var(--lrg-line);margin-top:var(--sp-1)}\n.lrg-appraisal .plan.nav .pr[data-room]{position:static;display:flex;align-items:center;gap:var(--sp-3);width:100%;min-height:48px;padding:var(--sp-2) 0;border-bottom:1px solid var(--lrg-line);border-radius:0;color:var(--lrg-ink-2)}\n.lrg-appraisal .steplist li:last-child .pr{border-bottom:0}\n.lrg-appraisal .plan.nav .pr[data-room] .pn{position:static;flex:none;width:28px;height:28px;border:1.5px solid var(--lrg-line);background:var(--lrg-bg);color:var(--lrg-ink-2);font-weight:600;font-size:.8125rem}\n.lrg-appraisal .plan.nav .pr[data-room] .pl{position:static;transform:none;flex:1;background:none;padding:0;max-width:none;font-size:.9375rem;font-weight:500;color:inherit;white-space:normal}\n.lrg-appraisal .plan.nav .pr .ps{flex:none;font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;color:var(--lrg-ink-3)}\n.lrg-appraisal .plan.nav .pr.done .pn{background:var(--lrg-accent);border-color:var(--lrg-accent);color:#fff}\n.lrg-appraisal .plan.nav .pr.doing .pn{border-color:var(--lrg-accent);color:var(--lrg-accent)}\n.lrg-appraisal .plan.nav .pr.cur{color:var(--lrg-ink)}\n.lrg-appraisal .plan.nav .pr.cur .pn{background:var(--lrg-dark);border-color:var(--lrg-dark);color:#fff}\n.lrg-appraisal .plan.nav .pr.cur .pl{font-weight:700}\n.lrg-appraisal .plan.nav .pr.cur .ps{color:var(--lrg-accent)}\n.lrg-appraisal .plan.nav .pr.opt .pn,.lrg-appraisal .plan.nav .pr.skip .pn{border-style:dashed}\n@media (hover:hover) and (pointer:fine){.lrg-appraisal .plan.nav .pr:hover .pl{color:var(--lrg-accent)}}\n@media (max-width:899px){\n .lrg-appraisal .wz-plan{padding:var(--sp-2) var(--sp-3)}\n .lrg-appraisal .wz-plan .plan-hd,.lrg-appraisal .wz-plan .pbar{display:none}\n .lrg-appraisal .steplist{display:flex;gap:var(--sp-2);overflow-x:auto;padding:var(--sp-1) 0;scrollbar-width:none}\n .lrg-appraisal .steplist::-webkit-scrollbar{display:none}\n .lrg-appraisal .steplist .optlab{display:none}\n .lrg-appraisal .plan.nav .pr[data-room]{width:auto;min-height:44px;padding:0 var(--sp-3) 0 var(--sp-2);border:1px solid var(--lrg-line);border-radius:var(--r-pill);white-space:nowrap}\n .lrg-appraisal .plan.nav .pr[data-room] .pl{flex:none;white-space:nowrap}\n .lrg-appraisal .plan.nav .pr .ps{display:none}\n .lrg-appraisal .plan.nav .pr.cur{border-color:var(--lrg-dark)}\n}\n.lrg-appraisal .plan.nav .pr.doing .pn{border-width:1.5px;margin:0}\n@media (min-width:900px){.lrg-appraisal .stephd .segs{display:none}}\n.lrg-appraisal .top .logo{height:64px;width:auto;max-width:none;border-left:0;padding:0 var(--sp-4) 0 0;margin-right:var(--sp-4);border-right:1px solid rgba(201,174,124,.45)}\n.lrg-appraisal .top .brand .bs{display:none}\n@media(max-width:640px){.lrg-appraisal .top .logo{height:50px;padding-right:var(--sp-3);margin-right:var(--sp-3)}}\n/* LRG site colors: teal header, charcoal footer (sampled from lrgcollective.com) */\n.lrg-appraisal .top.compact .wrap{justify-content:center}\n.lrg-appraisal .top.compact nav{margin-left:0}\n.lrg-appraisal .top{background:#3E8D8C}\n.lrg-appraisal .top .nv.cur{color:#fff;border-bottom-color:#fff}\n@media (hover:hover) and (pointer:fine){.lrg-appraisal .top .nv:hover{color:#fff;background:rgba(255,255,255,.14)}}\n.lrg-appraisal .top .face.mono{border-color:#fff!important;color:#fff!important}\n.lrg-appraisal .top .xx{border-color:#fff;color:#fff}\n.lrg-appraisal .top .logo{border-right-color:rgba(255,255,255,.45)}\n.lrg-appraisal .foot{background:#232323;border-top:0;color:#fff}\n.lrg-appraisal .foot,.lrg-appraisal .foot strong,.lrg-appraisal .foot .small,.lrg-appraisal .foot .acard div{color:#fff}\n.lrg-appraisal .foot .small{color:#D9D9D9}\n.lrg-appraisal .foot a,.lrg-appraisal .foot .lnk{color:#fff;text-decoration:underline}\n.lrg-appraisal .foot .ph.mono{background:transparent;border:1px solid #B89A66;color:#B89A66}\n.lrg-appraisal .foot :focus-visible{outline:2px solid #fff;outline-offset:2px;box-shadow:none}\n.lrg-appraisal .financing-section .lcard.team{display:block;border-bottom:0;padding-bottom:0}\n.lrg-appraisal .lco{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--sp-2) var(--sp-4);padding-bottom:var(--sp-3);border-bottom:2px solid var(--fin-accent)}\n.lrg-appraisal .lppl{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:var(--sp-5);padding:var(--sp-4) 0;margin-bottom:var(--sp-2);border-bottom:1px solid var(--lrg-line)}\n.lrg-appraisal .lp{display:flex;flex-direction:column;gap:2px}\n.lrg-appraisal .lpn{font-family:var(--font-display);font-size:1.2rem;font-weight:600}\n.lrg-appraisal .lpt{font-size:var(--fs-small);color:var(--lrg-ink-2)}\n.lrg-appraisal .lp a{color:var(--fin-accent);min-height:var(--tap-min);display:inline-flex;align-items:center;overflow-wrap:anywhere}\n.lrg-appraisal .prose{max-width:680px}\n.lrg-appraisal .prose h2{margin-top:2rem}\n.lrg-appraisal .prose p,.lrg-appraisal .prose li{line-height:1.6}\n.lrg-appraisal .mailform{margin-top:var(--sp-4);padding-top:var(--sp-4);border-top:1px solid var(--lrg-line)}\n.lrg-appraisal .mailform h4{margin:0 0 var(--sp-2)}\n.lrg-appraisal .prose h1{margin-top:var(--sp-6,2rem);font-size:clamp(1.8rem,5vw,2.6rem)}\n";document.head.appendChild(s)})();
(function(){window.__aptLoadPdf=function(){return new Promise(function(res,rej){if(window.jspdf)return res();var u=(window.APPRAISAL_PREP_CONFIG||{}).pdfLibUrl;if(!u)return rej(new Error("nopdf"));var s=document.createElement("script");s.src=u;s.onload=res;s.onerror=function(){rej(new Error("nopdf"))};document.head.appendChild(s)})}})();
(function(){
"use strict";
/* ================= 1. CONFIG AND OPTION LISTS =================
   Everything an agent or the broker may want to change lives in this block.
   Nothing below needs touching for the logic to keep working.
   Agent settings: window.APPRAISAL_PREP_CONFIG = {...} before this script runs, or URL parameters. */
const DEFAULT_CONFIG={
  agentName:"Dao Ly", brokerage:"LRG Collective", phone:"(801) 755-7519", email:"dao@lrgcollective.com", license:"", website:"https://lrgcollective.com/dao-ly/",
  chrome:"full",           /* "full" shows the logo and name in the header. "compact" shows only the Selling, Buying and Financing tabs. Use compact inside a Lofty page that already has its own header. */
  mailEndpoint:"",         /* address of the Resend mailer Worker (mailer/worker.js). Empty hides the email forms */
  pdfLogo:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAADQCAYAAAC9WlyjAABKOklEQVR42u2deZhcVZn/v+85595bVZ2EABIhiLgNYreQdDcBXIZ2QQfHddRbjo7LzDi/xGUUEQEhSZ86nWYXcB0l6sw4btjXZdwd90YHEdLpxJhWHHBDQAJm7a6qu5zz/v7oqhgwe6oDIefzPP1Akuq6Vfee+73v+553ATwej8fj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8XgelpA/BZ69hplQq1Hc00Mb1q9/wNqZ19PDyfr13P5zPDFBiGPs+Lrtr6nVGEQAwP6kerxgeTqzNrSmAUDM6+nhJI4diDoqMHEcyw3d3TRvYoKTkZGOv7/HC5bnEW5BxUkiACCpVu2D/7n/iiuOcJPZfEg6kckeD2C+cJgHgbnM6AIhJJAEM4OQg6kB4i0M3A+me0jgLhD9Pms0/vDzyy+/9y+Or7UYAMQo4GCM8xfE4wXL8xdrIB4ZEUgSJEmyXaQGtFZTwMlWytPJYRHYLWCixxMwTwSBICkfLHZg/rOBRETt//nzf62FKwo457YK4Hcg/IKZVzmiWzLn1k0Ys3HHzzWgtfTi5fGC5QG0FnFPD+1oSS28+NJjVInPYthzmPHXAE6SpdJ0sKklNuycBeBaIiQIkEQ0LUhEOxcxZseAm7a8iAhQpBSElIAQ4DyHy/P7iMQtIP62de67a4yZ2NF1BPAAQfV4wfIcLkI1MUHtm//U88/vCuYceTbAVSacLYNgHojg8hyuKCwRWTAHpBQJpQAhAOfA1sIWhSXmrSCaAtAEcw7AtcwrBXAERgXAHJIyIqVAUk4L2Z8FMAcAEiKQYQgQwabNgkE3E+HzZO2Xxoz5/Y7WYFKtOh+w94LleYQLFSYmCC2h6tX6SSSDN4Dda0QQPIGEgE1TgDljsJIqEBQE08KUZQ0C7mDGL4h4PTPfIYT4jSXaUDTkVhdmU8cAzVFjih2Pd+bWrZGNokoWRbMVcBSAxzqixwPUTUA3AycJKR8lghDsLFyWAUAGQIkgEEJKFFm2FYxvMMTHxvXS7223ukZG5M7ibB4vWB4c+oH09s3dPzzcB4e3AxyLKKq4LANbmzGzlGEoSSnYZrMAYy2AUSK+0QmxZrwo7ux0LKlb66NKQvQQ0dOdw7MJfIaMorkAwWYpYF0GQaEslcDTsa//FZY/uGpiXdISXkIcC3hX0QuW59BnRytk4dDQAglxARNeJYNA2WYTzJwKKSMRRbCNBgN0ExF90TrxrTVm6cTO3q+dVzVvYoKT7u4dc6oenFdF7TgWajUCgHb+1q7SJPovueQ4F5bPIkEvBbvnyyg6mq2FTbMCAGQpUkQEVxS3gt1VY4ODn9/+PWcg7cLjBctzsNy/aSHh/ksuOY5L5UsIWCzCMCyaTUdAIZQKSSnYLL2TmW4QrrhhzJjVO77NgNZqe7KnMdzxuBEzxdWq2NDdTQ/eDewfHj4OBb/Mgd8glTyDpETRaDoSVIggCEkIuKL4ATurV2v9I+8mesHyHIIMaK3asaS+oaHFBKqJKDrONhrMjnMZBiFJCVfka2Hth7Nmc2TdFVdselikErTzwBIgSf4sPL3GPFcwvRWCXirCUBSNhgXgVBQFzlpmxsrC5oM/M2ZDS7R8UN4LludQyKdKqlV7yrJlTw7D0ntFGJzj8hwuLwqhlBJhAJdm6xzjanHcvBvGlizJt4vcwy3fiZkGajU5aoxti89pxixyEBeSoFeSlHBZlgFQqlwWRZrdCZu/a7UxI61cCOljW16wPA9XF7AlNqcNDf0zk7hGKDW3aDYtmEgoIQDc5Ziu2DZ39kdvP/fcdLtQ1Wr24R77ieNYJt3d3P6O/cvNszmgmgyjs1rpF6lQKmpZjh+nqanzx668csuO1qbHC5bnYRRYP/X887vknLkfVFH4jy7L4KzNiUgRERiYzPNs0brh4dt2+J1Dz23SWgDAduEaGvoXJlohg/DYotksAECVy8ql6YSzxRvGjVnl41pesDx4eMWrTtX6pEAFnxFh2F9M1QsSJIRSwuU5k5TE1v6pCT6pp6dnSyuAfmiXuky7ew4A92o9n6R8jwzCV9s8B1ubyjCMmLlORf6mVbXaJ+M4lr642guW52EgVn1aP4eC8LMk5TzXaGakZAgA7NxaEJ1CRIKd25gFqvvnS5feC2Z6pNy4O7p8/bUVb4Ck95KUc20zzUiKUAYhbJYNr64NLgcztcqJvGgdwgh/Cg7dG7V/sPZqCsJvAphnG81MRGEIIRpgV2V275ZhKNoFySLLHnE36qgxBZgpjmM5Vlv+CZc2n46iuEV1VUJ2Li+y1KpKeVmfMR9HrUYg+rNb6fGC5Tl4YtU7WFtCUfgZWBtwlmeqXAqdtb/m+tRzxrROhBCzd+ye8Mj1EYiTJLEDWqvx4eFfqE0bn2WbjU+pSiUAgHxqKlflyj/3C5V0ax3AGOdFywuW52C6gYO1t6py6SOuKBwz57KrEto8u4majWeuvuyym+M4ls7RYRVoHjWmgNbi5uuua6zW+nVFozmkokiSELKo1zNRLr28TPKL3VqHMIa3u4geL1iemRSrwf8nStEHbZZZMBeyXA6LRuNr9Ic/PG/sssvuOed974sO2zYsxjgwE0ZG5HhtULtG8y2klIAQqpicymSl/MJIiM8hHhF6ulzIi5YXLM9MidXCZfqVIiqtdHluwWxVuRwWzcbI+PqnvGxs5cp6HMeysXHj4b2FT8SoVu2A1mpsqPZhl2avJyGIlFT55FQWlCsv6+v5xb8bY9yA1tKLlhcsDzqbNDlqTLFg+fJnyCj4FDvn2DqryuUwbzaTcedejZHYQWvhG9w90EXsv/76YHyo9kmXZ68XUgqS0+6hqlRev1DrK0aNKVqi5fGC5UEHEiWTJLH9Wj9WBuHniShyeVGoSjksGs1vznH2NajVGLUa+TbCf8nYkiV5/+LFwbgxn7Jp800yDCUTibxez4Ny5aKFg4NvbImW8mfLC5YHB1gIPDFB3VqHTojPySA41mZ5Jsul0KbpqmLblnjUmMKL1R5Ea+XKadEaGro+bzQHVamkwAybZVaG0b/1G3PGqDFFuw2zxwuWZz8YqNVkkiQ2grg2KFfOtI1mJsIgdHl+V+7s3/3smmumEMfSi9VeiVYxoLVaM1RbYZuN/1CVSoDCWiIKGfSZUy5/95FJdzf7dAcvWB7sX33gqDFF7/Llr1Cl6K15vZ5DCknMubNFdZ0xf4hHRnw3gn2wV0drNRvHsdx6//1vLpqNm6ct1SyTpdITgmb5wzDGxT09PgDvBcuDfY1bxbFbpPWxQgUfdtY6MENGkbRF/s41xtw0oLXyBb3Y9wTT7m6+/QMfSJ1zr7ZFsVEEStlGI5Pl0qt6B2uvS6pVG4+MeNfQC5Znr62rnh4CERfMHxBRdAxneaHK5cA2Gl8YN+aDvmUKDihPa0BrtdaY31KRLxFSCgbI5bkjKa/r1Xp+Esc+E94LlmdfWsX0G/NSWa68smg0cgpU4NL0ngL8FjBPtxL24EDSHQa0VmPGfN6mzf9QpXLAeVHIUnQ0AdeCiL1r6AXLgz3vCibr1/Op51/d5RjXwFoGAJKSkNu3/8yYDXGSCB9k74BoAQ5aCwu806bNP4hABUWjkYuw9Kp+Y57nXUMvWJ49WVctMZJdU+8IyuUnujzPVLkc2LT55bFh83nfiK6zrmHc00NrjdlMlt8JpQg8PWODHV89oLVK1q9nnwXvBcuzK+uqWnX9w8PHkRTvsmnqIIRyWVYXSp0PgFo3kKdDtK2osSGd2Ebz27JUClyaZbJcXrCV6HUwxsUjI/7+8ILl2al1BbAtinfJUmmuszaXpZJ0tnjf2PLld8QjI94VnMnnhRIXuqIoIEi6omCAlvVrXUni2HkrywuWBw9KY6hW3YJLLjleCPEvNk2dUCqwjcaGolS6GszUunE8M2RlrRkcXMtF/mlZLkuX5bkqlZ/AkK8FEftaw4cXvobqYZDGkABOBsGbZVSaU9TrqaxUItuov3fdxRdvip/4xEMndjVD6QDxxARt6O6enhjd6eEZSQIAxFJearP0VSRF4Iqcmd153Vr/52itlsMY8nMOvWB5mCkhsv0XXXGEo/SNLk1ZSBnaRv2+PIo+AmZKDqU0hhlyW5Odjf3qUJZ/kiS2taHxf7212ogqlV9v681MlUsnU5a+EERf8rlvXrA8mK4XHAUKV8peoUqlY4tGI1WVSuQa9Y+vu/jiTQPN5qFwoxAA7tZ6VkT0cSHkEWytA1EHYj/EABOYU0hxBzHf2HDum4kx2Y6zGDtlZSmlrrNZ/g8sIBgAHL8ZwJeeBbhRv1y9YMHnA00Hddm9kZ0DESnbbDYF80cBHBpJoswAEbB1a0hz5r5UlkoRF0XH/SciAjO/s+zcul6tLxw35ludsrSSJLFaa2GWLVvTO1j7gSqXzi6aTUtSPrt3aOgpZnDwFx0VSA980B2H5rTmXq1PISXPsGlqZRRJZvetVcb8GlofUm1jZBQxEzYXzaYtmmnBRQE415mf6bFlsGlqiegUGUbf7B0c/Ke20HTi8/+wdS8Q8Udbtp2VUaTIudcAwIC/V7yFdVi7g4AYBRyTjFUUSTtVz8AsBfMnAFArGH+oIQFIGYUo8uxaye5G61wghNh/K6gAHPFRQtI5QqlXujy3EIJEGH20Xw+vN2bZLXE8IpPkwDYmRo2xANA85phvlDb86W5Scr7Lc4Dxiv7Fi4d8DMsL1uFe02bjOJZ3gF/CeQ5SMrTN9O4m4bsA2rthOAQ3EkBCgJhHx2q1r3TwnT/eNzRUJaU+6YqChFKB5fQaaD2QoCNJtdwKvk/2GvNlGUZvLpqNXCh1Mo4/vg/ATzsZ7Pd4wTrk3MHfd3f3QIgem+dWlcuysM1vTpja5COhDIeBWfHIiNx2zz1q9nHHHZB1smH9epqcP5/GliwZWaj1yUG5YopmsxBKPrMP3Lt6cHCsg2JC7NwX2RZvJoBFGJKrN14I4Kcburt9EqkXrMPXHcwgzlZRJG2jkbJzEnBfAUAb1q8/5G8MAlwyPb2GvnXuubYjIq+1yIAPikbzHUSYK8IQRaP+XABjnRCTdo6XBG6yWXaXkPJ4Lgo4wvMADLbdRg980P1w4lnbd//4OXAOIApdmm4SwE0A2N8Y2GWO14QxG0G8WgQBgRkEcXInDcN4ZESOGVMH6EYRhnBF4QAsOG3FihMA+DbKXrBw2CWLGmPck6+8cjYI/TbPIYOAmLBqzJj7W7tePqsau2huCBBAd5EQYGYw0VwAmNfT05Fz1rZumfh7reuVqygqW+dO97uFXrAOP6YnDmPW5GS3EPJYdq6AlCCmHwN/3l737DZA9mf3j91M5MaBhbjZpqljZgUhAOYz/Yn3goXDMX4FAE7KhSIMQYDjogAEfgoA8yYmvHW1C1pF4Mzgx7QSbQHQ/TtaRh1wPRkA5lp7B5z7nZBScmEBUN+OgubxgnWYGQlY2HI5AptlDSHEBAAk3d1esLCLoHutRosuu+xoEqLX5TmDCCBe1/FLo7UYNabJhPWkFNgWIPCT+7WutGJpfrcQfpcQh1E5Dgg4mZ0DSUXsit93FcU9M1lAHASBHNBaTa5cSbO07pgott9vEpDugYIsWhOV1YDWB3SMeT09nMSxAxFbbS6Q5dLcotksbJoShPhupy2f9i6uYFpHUr7IZpklpmPJFicAuK1VheAfLF6wHvEQjHHdWocAnchFAVIKyOwdo6ZWzFi9GjNvmT1749i5585ktvbGPl2btnoAkBDbRrUuAHTkmN1ah+WhobeBxIW2mWaqVApto/7VcWN+obUWZgbOmwX9UjgHAqyIwtA18DgAtx2iVQhesDz7VygcAY8CcAxbyyIKicC/3vHJ3smCYTA7EHXN3rj5QwuNqZODIGLu4KYnkYBjhxITZhMAVxSA47f2GvNcMAe0399JwDGzEJgLxhmkgpNsluVCytDl+aSQ8gIAZDp8mdpxRAn6tbMWzEwkBCDciUAH42UeL1h4+O8QsrT20U6JLiayYCgw/a7jppxjZqBgZgsgkFH0Rpq5eBwAYLr2jsHWQgbB35CQf8MP2NLb9e8TCBA03fmhPf6BGdIxGNPv6dKUVbkcuDyfsllaXbNixW0zYZW244jW8r2EPCei6a6jJE/wixg+6I7DK48INgiOEmFIBLjp5Ee6u+MiIigKKhWlSqUoqFQkCTEtBjPwQ62fB5l32/9tb34fBNhmk4t6PS8adVs0GoVtNgEhpt9fCJCUqcuzrxaN+jPXrFjxTcSxnBEXulZjAAgqaiOItrTvEwYf61ext7AOv0CWc0dvv8GZAdj7O5X82HYppcV4tnXLcmdtLphmzIVhYuLpY1aIcT6E6BJSwuXZDQBWg2m3LuH232cqA/wOGYZH2DQrhFLK2fyXtln/IJgCEvIu5+T4uLnk9k53Hd2JLz1tMR599Fa654+TJMSjph8sOMqnnnjBOmzYHvsgOgJEYICctXBCbNuh8yU6UcKyanjwNgDDB/P79enamwF0kVJAnn16tTFf25ff7zfmm2ztV2UUHmPzPJcqeKzLbb7aDH4ID+obn8xs+RIDwNiSJXlvzWxrNQ8EM8/2qSdesA5HKi3rSrC1sEXe7PiNwEwDtdqMT3yZnD+fZt19N2/JsiOZWnYjM8B8RDutAXuxU3gfIMa0/mn/smXPdWH56zIITrB5JoJZs67vNeZJ41pfOKC1Gq3VLIj4IG6U1FubFwBRebvLaIxfxV6wDhMcwh3/FEqZz4Bbw6MdSinYkzCCiE9597sL9QBXj+yoMcWA1tjb5netYQ/rerV+DkN9XYbRSfnUVDMoly/oqw2VR2uDb0OtRgelXXHre4EoR0uwCBy2z61fxPBB98MFJvLb4thpU8MiHhmR48bcnk0Wz2VbrFVRVMobjaYql/613wz9J4gAU3touiawz3D3gnV4sqPFQdZfBzx4uOm6q8wfUBRnuzy7WZVKpXyq3pTl8hv6aubz3boWwBg3o6LVToAFxHREiwDaft28cHnBwmGU7o5m27UgImInIn9WHihaiGM5Zsz9k9u2Pd9m2fdUV6WUT001VLn88rJUX+nWehaMcYhjOZOBdwZKAAPTXmH2551djxesw0awaHI6MA0mpQAUFQCIJ3r8k/vPs7es1lrcdvXV22bb4kU2Tb8cVCrlvF5vyCj6m7IMvrno3e8+Gq1BqDMwa7G1I8ld3B5lRpgCsL1FkMcL1iOadp6Vc7wJ0/cAkxCQSs0FAMT+HOEBGRrTbt+oMc3ZtnilbTY+E3R1lfOpelOEwTNtues7vVrPT6pVOzAw0PENpFNnzSoTaDY7BxICAG3eMQHY4wXrkW41AACkEH9yzoLBNK1a9GjA16jtMq9MazFaq9kxrf+hqDdWBl1dpaLZbIow6CWpfnCK1k8YHR0tWmkUnan5BEBpOpeZZ4Nbf8G4z18nL1iHj1618qwyyPtdkecEkiACMT/Gn509J8NqrcXq2uCSotG4VpXLJZc2UyHlSaEKfnDaxfqprTQK1amusOTco4QQsxhoJam6u/3F8IKFw6j4ebpGrSnuJdBmEAkwgx0e18m+5I9IiNgYw/HIiFxdGzy/aNSHZKkcuTzPiOixXAm+d+ry5Wd0QrTaLp+w9gQKgu01n6DOF6l7vGA9rG86ABi78t1bwXy3kBJcFADxk3YYM3VIYqOIHtSCi2Zg+5+TatXFIyNyvFbTNm1eIKMotEWRA5gXhNH/9C3Vzxk1phj4wQ/UgQ+ioL8iKcGAcHkOYv4dAIz6WkIvWIcLrR0tBuEOkhJsLRj0+NO1njPdEIAPlfgIxSMjsn/lSgUAtl7P6YHTfgoAXD7qKDmgterg9+LWvEO1Wuv3FM3Gm2UQBM65AsxHUCn4Wu/y5S8effaz99vS2m7pMvW0ip4lF3ZSAr8FAIyM+L7uXrBwWBVAM9M6CAHHXBDRo1PgCYfIljm1RTepVu3YkiU5AMwKw3nYodRLCDEXzPStc89NR40pQMTxyIjslHC1Xb9xYz5is/R1QkrBzI7ZRSKMvrRwcPDV++sebrd0CadwUUAoRSzoN38LbPClOV6wcDimNgiHcbYWBDgZRSSYeoGH+dy71szEpFq13VqHvWb4xf1DQ9f3maFxDsNbAMwFM9s0ZYCu7TVDE31m6IbThob+eZHWxybVqt0uXJ0VrU9x2nwlSZmDQc45VmH0mT6tF++zaE0LKp+q9TyAT3ZFwaQUGFhvjHEzkPPl8YL18CVZv54BoBBurU3TdLtVIvD0h3PgPW43y4tj2b9ixZtLQv1MBvIrIowWkxALwTiqlQ5Arf/OEkKcLMPwVRRGH3dKretbMXztKVo/JqlWbWtgLHVEtH7wA7V6xYov2bR4MQkxKYRQ1tpcRKXrF9Zq57drFIE9W3dxtSqmHyhigQzCOQByABDsfupTGrxg4TDdoqe1ExN3EuGXpFQroItnDGitkmr1YTemfkBrlSSJXbBsWU//ggU/FGH0byToyTZNc5umEEpBRhEoCAhEIKVIRhFEGMLlOWyzmbHjR6kwPC9U4Vh/bcUbjTFuu8AdqGi14lVrVujvFFn6AgB/ElIGLs+yoFR+T682taRatXGc7FEkN3R3T+8QSj6rZVmRy3OQED/xcwm9YB2WDGgtkSSWgf8VSrErCgshTpq09ik7Nql7uGwSjBpT9C7V56io9GMh1TOLej2Fc1DlcgDmu20z/bhtZv9kbfEsV/Dp7OxZedp8jWs23s/O3SbCMBRSIq/XU7CbJ0rhx3prQx8CEWutqWOWltZq7YoV/1s08rPBfLdQQWibzUxVyrqvVrsmSaoWWtPu4mijtZptJYk+l4sCQojAWfsHOLdux9QUD3w/rMMNJ8R3mPktRFTIUilyjp8HYF2np+cciBuYVKt2wVL9fFkOv8zMYdFspjKKIs7zTS5tDufNxn+su+KKTbt4i88OaF3amqUvFSSXqnL5lKLZLFyziaCr6y292nQZo/8xHhmRnbAs26I1asyaU5Yte04QRt8QYfiEotFoBpWud/YPDc0aGxxcssueWloLELnTtH6Cmx7W6mSpRNxs/njMmHocxzIhsn7legvrsKL9FFfW/tg1m5tAFLK1cOCXPeApj4c2wJ4kie3Vlz1JReoGZg5dXmSqXI7YFj+1hDPGtL523RVXbIpHRmQ8MiLjOJaIYxnHsYxHRmRLPJrjtdrn4IozXZ69T4ahIiLkk5MNVSm/YeHg4PJpdy2WneyptW54+DZOm89x1q5XUVTK6/WmLJUX95mhzwzUanJn7WnaGx6O6AWqVCq14lfEjr+xo7vo8YKFwy2BNG61TwHRD2QYkcsyS1KesUjrk0DED7FbSLodaEf27yIIjpwWq1LosuxHk1u3Pm/N4OD/9S9eHACgpFq1SbVqkySxSBKbJIlNqlXb6jRKA1qrMWPqY8uXv8Ol2QUyipQql8twjGjO3KF+Y16YJEnHRKvdU2v80kt/l9XpuTbPb1WlUimvTzVUqfTqbVJ+8czzzivDGLfjMbdbtYzYWQsAYdFsblPE3/HxKy9YhzXtpzWzSwAGHFsVRWEhRPWhTm8Y0FoaY9yve3peqyqVv7ZpMxNhELg8/72V9VfcdvXV2+KRETm2cmWOByaL7gweNaYAM8UjI3K10e+xjeZ5rsg/VzTrHy2y9KPO4YRO97Rv99T6+eVL77V/Kp5vs2xUldvtaUovzo886uv9F110RJIkFnEsWy4i9w4NPYWEfLpNUyujiMD8/VuN+WM8UyPFPPvR98fzUJ17XqD1XAn6FaR8lBCCbJb/KiU+ZcKYvRGDGVsTJ2odHU20TqjgibbIrQxCVWTpC9cY842Wq1fsdy7Xwbzx41giSeyZ11xTzibrn1el6G/zer2hyuWyzdJbCmtf/DNjNnRrHU4Yk/XXapeLcuXddqqeyXIpdFlaHdM6OaDv7PEW1iMAjkdG5FpjNoPwBRlF5Ioik6XopEiIvwHAHWuXsq87mAAfCbxclspPckWRq6ikXJp9a40x32jvGuIA0jrieDq+1f6ZUfc3SSy0Fjeff36D7rrzZbaZjgSVrnLRbDZkGJ2upPregosuetyEMVn/FVccwYzXuTRlClRQNJt3RZOT32rFxnywHX6XEL4/FgBrP+aybDFPD2sHOT4XwFcfiphJ+5iC6B/hmJmZ2FoISVd0yiJPkoOca9YKsI9NC+3f95kVk0Gl8s95vd6UYfhUmj3n+6dofZZrNp8dVCrHF/V6qiqViJ391E1XX73NW1fewvIASFpP/9UrVoy5vPihjCJVZFlOQfCchVo/HQe7FKTlri26Sh8L0NNslkKGYeCKfM0q5360PTaEQzRhlxnQmlbr5W8sGvUPTPfUSlMhxOMDohsBqtksYwihijRtkhAf9cF2L1ienfRecpKubXUGYCElCaalLVE7+J9lSp0qgmAWgHw621t8A8a4lruIvY6FMe/bz0zHVIkYxnAcx3K11m8vGs3LZLkS2SxzJNXjhZRPcHlhZRRJtu4LY8uX3xHHIz7Y7gXL84DdLK3FWue+6dL0VhEEYZGmuQiDv+3VK86aoSEL2F0nCUf28SQlwMxwDoJ4DfZrih/t28/B2WTgJElaPbUGl9pGYykFyrFzBVvrSAph87xgS1dPC2jiFyl8DMvzIMsmqVYtG7MCRF8BMyAECPkVYH4GqtWD+nmI6WgQTTeuKwrYVluVeXvTuK41Mbm/VnsfhVGvzdKCdv5gpJZAETOsjMKA0/wHY0YPaq2FmVmrZntPrVGjL+vT+mRZrrzONhqpLJUiW2+MrBmure1UBr7HC9YjzsrSWgujB7/WN2hulOXSWS5tZrJcflpfrfaGJEn+82DePAyEOw4ThXM59q0fOoNxhgzDM9g57HbQNRHYOahyBXm6eQsATExM0MGI140C7nStH2Oleq5Lp2NXLstSIjYAqN1Zw+NdQs8ubBuE6iIuCgZIuKJwEPLyRZdddnSyfv1By37n9qBXZhARSIgy9nEOGbf7oDODd/EDZrgsg8vyrEhTC1D9oMbrjHE5cJWMovlc5LkslaQr7IfHjPllHMfCx668YHmw6xl88ciIXL1s2c1si/+Q5bJyWV7IKDq2aGbXwhh3sLLfBdzGlvHjSEqA6BgA2NC9F72gWjc5g9+eTTZegMw+H7b4ix9Oi3OQu+cx6KciDAI4JxksDlYHiqRatb3L9EtkVHp13mjkFEWqaDTuiYhXQGuR+DbI3iX07EVzP61FlgaXhCJ9kQiDRxXNZi5L0et7tf7yqDFfnMmcoHkTPe3x7L/nopiWLCEAyyfv6w7euDGr9uZ1fbr2HkDSQS3qjmO36LLLjrZ58W9sLYMZQinBWX7BzUNmYzwyIhMiL1hesDx7zAKffvrf21ervVOE4adcnlu2zgmpPny61reMGvOHmSpvSbqnYzZBoW4rKM/AHMA5EPjpAHif8pG0FruakPzrTZvEE4480v3ml798knXcjaJwIooOhnVFA4AYJSrsYG2lrJSPL+qNTFXKoW00vrp6qPZpH2j3LqFnPzoNrK7VPl00momqVAKX54UIgnkFiU9Ca9FyDWmmuqGe+Kuf/R7AL0UYkk1TBomn9Wo9H8bsfRzNGLe9i8ODfmbdfTcn1aq1zj2/1QQwB828kdW/eLEaNaboHRw8T1YqL7fNZibCQNk0+5MCvwXMPtDuBcuzv66hgHuLbTbvFGEQ2kYzU+Xys3qZrmk1qpMzVUuYJIllxv8IpQDmTJZLswjiNQC4A3E0GgVcPDIiCfQv03MZZ16tBrRWYytX5r3Llz9XhNHVNkundzakFFy4JbcY84c4SXyg3QuWZ79cw54eGjPmflfkrwNgoaTIG41cVcrv6NX6TaPGFK1+VOhsHGs614pt/mmbppaJlMsyhqBzT9d6zijgDmS3ckBrCWPcHevXv06WSqfaLLPMLA9Gm+dTtT5JhNENYBZcWBdUKkHRaL5/fIX+wsO1n77HC9Yh4xpOD1ZYMcp59i4ZRdMDS9PUyjD6UO8y/ZKxlSvzTnd0SJLEaq3FmuHhtc7ab6lSSXJe5DKKHpMBwzDG9c+fLw9EOBYMX3I8SXmVKwpHM2xdaa1FUq3aU7WeF0j1ZZLyUS4vclUph0W9fuMc4vNbn8uLlRcsDzrQo3y1Me8tpiY/FlQqAVtn2VoSUXDDAq2ftb/DQndr4LUSN6UUy12eWygpbJoWKoze1q/1a8aWLMn7r78+2JehqG0Lpl/rirSlEVLBMa4o3IzWD7Yy5p+k9ZxAqq+IIDjZNtNMRmHosuy3kt2rRo0pWnErH7vyguXpgGjZeGREPumpT31TXm/8T9BVCV1hcwBlFQRf7lu+/K/bs/k62UMqjmO5anBw3Bb5e1SppMDsnLWOVfCJhYO1V48tWZKDiHfoZ0U7K9OJR0YktBYtl2wepPqajKKn20ajEEIokrI9x7DjbiCMcU+/4ILZc4T8qgjDM4pGMxOBCpndZpulL/OdRL1geTADdW/r13NSrbr61La4aDZvUZVy6PIiA2MOhdHXFy7VZ48++9kdjWm1C4Tl/PnLi3r9h7JcDrmwBZxTKgw+029WXNV/0UVHjBpTtG54htYibrcbBghEnFSrFsa4XmNerKT6iQiCZxf1RibLZeWsvdPZ4qciCEQnRattzZ2p9VHN2XO+KaPoLFtvZELJAEDKef6KNcPDa9vzFv0Sg2+R7JmZXlULL774GFkuf1uE0cKi3shEoEIAqc2z160ZGkpaeUSuIy7OdCEzFl122VG2KL6lotJp+dRUTkIIWS5L22j8hkh8hIi/vGr58l+1Oi5s56mXXvroUsHPdHD/IpQ6h6dLcVIZRRGASdjiLOfcYlkqv4mdg0vTL6w2tVfGcSz3V0jaibW9S5eeKMLSl0UYLLCNZgYlQyFEbvPslePGfMU35fOC5cHB6U++8OJLjxEl9z8yCnttvZGRkiEJAZsX548bfe32mYKdsB5aQnnKu999ZNjV9V8yKr2oaDTAzqVCqUgEAWyaZmC+Hcy/A2grEyJiPh5CPFGG4VHMDJumOQARVCrSptlvbJq/ds2l5qbeWu1zMoyqAA5UsGhAazlqTNG/3JzBgUyEUie4ZjOjQIUgymxaVNes0F/2YuVdQg8OSotSG8exXHP50vtoy6bnuyz/seyqhOxc5qx1qly6pn9oxfUnal1KksR2JBjfai+87oorNo0tX/7iotG8gIg2BZVKBGYUjUYOZkVSdosoeoEsRa+SYfgyCoJFYD7KpmnmsgyqXA5EEMgizT6Z2/zMNZeam1quY9GJga/t6Tz9euj1CNX3haATWomhIYBtLs9e6sXKC5bnIWirrLUWY9dee3/jj3e/wDXT/1aVSsjMrmg2CxFFix+l1A8XLBvqGTWmgNbigLs8TLcXJjDTar38PcVU0Vfk2VUM/FaGYSBLZdFKMgVbCzgHIQRkqQQZRSGE2OqyPHHsBlYPLnv9z4zZEGsddiDYTe041Ilal3qN+SBFwSeYXcVleSbLpZAZd3GRP3/cmG95sfKC5cFD09kBWouJf/u3yTG9/OV5vfFeVSopIlJ2qp4JGZyhInFTb622BMa4VntjdUAhgFZX0HhkRK690vx29bJlF5Etepyzz3VputymzRtsnn3f5flPbJ7/yOXZf9u0eV2RZ68WhKeODS6rji9ffiO0FmAm9PTYA94FbFlVC7Q+/VFK/ViVym+1aWrZ2lx1VUIuilupyM5abczNXqzgi589D/lQBQKAcaLz+mq1CZLq/aRUqUibqRBijiqVP9I/tOKFBL5gdHDwth1aq+x3UL7d0rnVJbUO4Putnz0mcE5MTFBijIUxwMjI/sfUWp/jzPPOK6dzj7pICLqYpAztVD0jKUIZRbJopp8qtm5+08+uuWYqjmOZeLHyguXBQz7yHgC1ROijC7Req1TwUVWpnFrU69Y1Gk6VSi+2RTHQOzR0lS2X35tUq1MHLFzGuFanc4pHRsSG9etpXk8PJ+vXM4xhMCOuVkV7uvUo4A645bHWIm4LHoDeoaGXZIxLVSl6qm00wHmRiVIUOmsbLm1euFrrD25vJ+Oz2L1gefDwydPa3p/c3NKt9TMidlfKMHwLAFk0mykJMUeVSsOi0Xxtf612xSzmTyfVagG00gBqNfvglIR9OfbO2h4nQCdEguKREdESQpcA6DfmDCaxVEj5YgAo6vWUiCLZVQldlv0UWfrWsRUrxqC1QK3G8H2tfAzLg4dlGQ/iWE4YMzk+OPhWztIXsnMT23fz6vUUQpwsotJ/Tkr1k74VK/7hSe97WzRqTNGOTbV22x7yVJdfH3mkaMXcdkw8fVrfihWfZRI3ySB4sc3zwqZZocrliKSsuyxdPqvIn7l6xYqxAa0VjHH7KcIeb2F5cJDSHrZbJdXqN558wQU/6po9+0KS8h0yCGbZZtPZoihEEJwmhPjUnM2PWtpvVnzMlcIbkmr1bjwwoI0kjg/uTT9dCE1jK1fmLeuvNCnlOQAtBvACEYQomk1n02YmgzAEEVyefwWpWzY2PLhu+3AJH6/yiaMeHGI5pn9OvuzX+mSWwSUAv0aGobTNpoPjgsIglEqhSNNNYP46EW6Y5dzoqDGTO2a7D9RqcnuMatrN4gNac1pT3NOjNqxf77YK8V8yCF8NIrhm+tnVRr+mf3i4j5lfDsexDIKTAKBIU0tEVgRBSEKA8/wWgC9dNTj4lU5sJni8YHkeBte3ZW1ZAFhozCIp5fns+BUqilTRbIKdS0mISEYR2FpwUfwW4O864Ftw7ifjxtyNXQTB96WZ37yJCU6S5C8Epdfo/1RR5Q0uy5yz9ncE/JGkeJqISnBZBrY2Y2Ypo0iCCC7Lx4XAdauK4tPtpFYA8AXMXrA8eOTUIcYTE9S2uE4dGupVwBKAYhWGRzlrYfO8IMCREKEIQ8AxbJZuA7AOhJ+CecwJ8XO29ndrjdm8vx+lX+tKJuUJivkkYu4D6B9JysdNT12WgoSAzTJLRJaECEUUwTVTsMB3mPkj4yef/GW0BNj3X/eC5XmkF1DvYI30aj2fRFAFu9cQYZEsleDyArbIHU2XzIQiCNAaWw+bZQB4AxzfA6LfgXEPAxuI+E/MvE1ANhm2YEghyEVM1MXMRwKYB6JjwXgsAY9h4FgZhoqkhEtTOGvbu5QkhJAiDMHOgfP8dwD9N8F9epXWtz5oTJd3/7xgeQ4bi2s68XO7ddI/PNwHh5cyu78FsFBGkQIDrsjhrHUEFAwIIlIkJcT0vELsQ+eHaRGyFs45S4BlQAghlAgCYDouBVvkdwoS3wfEl6JS8P2bLrpo2/beWkkivFB5wfIcrrQC6g/eVesdGnoKAX9NwFnMdBqze4IKwwAtS4utnf5xDgAcT4//4r/oadXa9SNAkhAgIaatNRIApqc+M/MfwfxzgH9smUdzYNXEDkH/Aa3VKOB8jMrjBcvzF0H0B4tXt9ZhF6LHOZE/xTmcQsRPZuBxAM0HcAQBXSAqkZStxUTbDSB2Ds65AsAUgG0ANhDwWwb/WgA/t0QToXO33WLMVvxlnSC8NeXxguXZa/Ga19PDuwpqD2itJoG5BMyxwCzhRNkJFzlAkBAM53IlZQNZVudSaWvwp/Lmm687v7Hb4+1iJ9Hj8YLl2de8KdpeM3gACaVxHMsdaww7kNfl8YLl8ezF2mEGajUCgLg1aWdHku7uaSGaFiV4y8nj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8Xg8Hg8eQWO+mP0oMI/Hc5AUyc+o9Hg8h4OFNaC1agDHukJ5K8vj8cwYQhVsATEL2DBqTHNXr1M7/VutBYxxk8B8JrqBlRX+lHo8npnCErGQSk46+zYAP43jWCZJYvcthsVMT3r/+0N/Oj0ez0ySb9xIwVFH8e0bN+Ywxvkz4vF48MjfJdy713g8Hk8n8LuEHo/H4/F4PB6Px+PxeDwej8fj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8Xg8Ho/H4/F4PB6Px+PxeHAI9nTHnibrxEkiNqxfv9P3mjcxwUmSuBnt1ay1GAB2OYpsFHAdmcSh9fQxDsZUD2ZCrUYwhg9Cn2uC1jPbu/9AzpnWIu7poV2tsdb13ffz1L6eD+X33ps11Vrfo7WanaHJyBSPjAgASKpVu8c1+XBdJ3tcRCMjcm9fHo+MyE4vkHhkRIKZ9un1fqjGIUMcx/u0ZvZ1PXgODwuL4jgW7SGHA/q6udvUZB8sn8JwjyPQHAYcgTdCiDuY1bpoVrTm5vPPb7QX1W5VfG+fjDso8WlaPwFC9Fqmk8F8PAmUHHMqIP7o4H5FQqwZHxz8xY43ws6GNO7pmL1FcYJUSvL8+XeOLVmSz+SFWaT1sa6rq6sxNXXvhDGTM3j9+ZTLLz8yLIqjHFCIopgZa27+PfeMLVmZ76N16QBgwfDw8cLaPgHxFGZ7Api6IJCB+T4H3A4h1qyxdl379Xuzxga0VlOFOo5VsVf3QAGIABA54BSwV1aAU4oePWfOH7917rnpzv69f/HigI477gSrlH1JUdxpdmFdLDRmQCp1pMiym2815l4wo0OWFrXORddWETxbOGe3bLzve7d/4APpLtekUl0zsU6cUoSiyMdrtXt2993U/ghFkiS2X+s+SPmmSUy+NChX5okgBLMDnANAIDn9YCwaDeSTU3f0DQ1/gdLGyqRavWP7U3A/TvqOi3GhHnqllOKNjt3Z4Zw5KhAS7CyYGUQEkhJsLfJt29A3NHQTID6xYdOfPplcd11jH0SLAHA3UCEV/C8LMU/cffdTAfzqwcLZKcsVxjgL+vdABc8rQf4DgJEBrdWoMUUnDzWgtRw1plBp/g5Rii5xzaagqCRaN0RHv1Z294mnAPj5ns5ZHMcyIbIAuH/FiucDtASOz1Gz51SEUmDnwM5NX18hwczIpybRB6yhSy/9VJFlH0+q1c27vL6t428ulR4j0+w3IioDzLsTT4AIqihQFEUupQwoCLDHc+QYQRRiw4aNzwXw/Qd8ntZnkCec8Ji8sL+Edfd/sVTqAbAJzNS+L9prnZhfVjrq6HfU77n7MwD+Ia5WZQJYHLiHIpJq1W6DeHv5UUdd2rzvvhuPP+qob/+D1uIB4rnDmhRSPY/yXFFUQsfWiWOoMEBh638cqNUePwo02/fd/gtW60Ofed415ezIqWEm8fZozhyVbtqEfNu270HQjc7y/0HSZuFIMuw8EC0g0LNkFJ0qS6ULc/D/6zUrrhgnumr7k3QfRKt9ARcMDfVIiPfKKDxbhiGyLVs2pVs2fwfAzSD6PZybIiHK7HA8ES8CibODWbOezs49/dE46q2P1vqCxJhv76ulxUQRCREwHQS3kiggIZRjJw+CmS1EECg0Gutdlo4xk6S9tCL2+hiB3AQAqNUYxuxCrEZkklTtKVo/JpTyWqGCWJbLyDZv3pZt2fIlAt1EjN9ZxqQULgLRcUyiH8Bzg0rXQkixEBZv7tNDlyRmcKS1Zh8Y22odXzWbk8z07y5NQ/CuY18MCCK2zDglKJd7bbP5fy5Lf7LHc0TMDCdJ4W4ASLq7/+IYrlBEggNmjnb2Fsn69QwAIlNXNe+77x9lGL7itKGhoWRw8MAflsyUELkFWs9lwtvyrVsdLJaNrjDFvDje1ZpTQinlsvRGl6W/7dg6IWZyThL43sn583d7P6p9EatereenYvILYdfsM4t6HdmWLf9G7D4wZswvd/2rWny9yJ+TbckulKXoeVKIK3trQ2embF8/QTS5t6LVFqterV8iQJ9QXZW5xdTUZttoXiXZ/cetxvxxV7+7QOu5mJqsEuMS1dV1atFofLNX64sTY67aFxeVgGnz7eD46g7MTCQOxvEKEQQM8FdW18wlMyzEvLvru1Drp0sVfDbo6npsNjm5tcjSq6Ms/Y+bL7vsrl29ZbfWs2iq/mIQv1tVKqfaPP9cX22of3Vt8KLW2v3zgM7W8ceMuR/AG/f2Yy/U+u2qq2uhazS/PmZq53UsmMzMtCtryRjXOi/39Gr96dIRR7+1+aeNbwfw1rinRyQHYl3XanIUKATRP0VHHHFsumnTD8ZXmB/paetq55+HREFKMYS4evXg4NfwEAxUVXsVTwD4acC8lMS3g1mze/LJybvY0b+Mm+XfevAu3byeHgaA9o6OmXZjvgvgu/3avJ2luCqc1fV3NDn5pXPe974XnVGr5WYPE1/jOJZJtWr7l5sXspJfkGGoisnJ1UWevX7t8PD69ms2dHdT+zO0jz+vp4eTanUzgJX9w8NfzaYmV6qw9CIRBFf2DtaCpFq9dB9Eiw5W0H56HR/cYzFROR4ZkdvuuUfNPu64jrqfSbW6y51irbUw1apduNwsklJ8XZbLc7Ot2261Bf5p7bBe31oEcmCH69teY63rOwngs/1af7mYql9OgXq7qpQv7B2slcZN7dxdXd+92TRqn4v/m5joAjOxEKXW70nshVu2u++93b7Y3XVOEgAgKeUHsq1b/4WUfN3pWl+eVKt37beVxUyjRLZb61nEONdlGUDqKgCY6Omh3fkYAMg5N3sG18mBWVhxtSqS7m5uMv4rnD2rJ5+cvNPm2QvWDg+vH9BatVMGRndjGsZxLLtHRtgQvb9PD/26aDQ+p2bNOnvDxo3vM8a8abeumdYimbbungRBn5ZhqIpGc6zJ9vkTw8Mb+xcvDsauv75oxT12uSgGtJajy5bdA61f2pelnxFh+CoZhcP9xvw8qVa/vF+B+EceLqlW7YDW9K1zzz0450JrYQD0a/0oJozISmVuPjn5Y9Gov2jtlVduaV9fENnRPV1fY+oAzu3V5i4AV6pK+e19Wq9PqtWVO7u+e/OQap+L3lrNtT29pFq18cgIDnjzaG9u4CSxcRzLZHDwtt7B2hdKRx/1mnTjpjcBWLa/VlbbuoqA1wZz556Ybtp480uJvj2utdib70QPxTppIfbohiWJ7YdYHMya9TdFozHFRf6qtcPD6/uvvz4YNabYG4VPksQaItd//fXBajP4NeTFW1yasgijJf3GPC9JErurp51uW19MH5Ll8hG22dzAOb1iwpiNA1qrsZUr871wKXnUmAJxLFGr8db773uDazbHSCmw4w+dcvnlRyYjI85viR984okJgjHOMV0ezJ79uGJq6jeW3SvGrrxyyz5fX2bqX7w4GDf6Kptn7yUhwCSu6l264sQkSdxBybuamfyOaeuC+Lp8asqBsHjRZZcdnVSr+/OdaNQYe+Z555XBdB4XBSTRlcYYN7AHPXg4IHYblKtWbf9FVxzhiC8hIeDy4prxFSt+0n/99cH+bOuPLVmSD2itxoZqn7BplshyGc46DWZqBxgfLJjGGNerV5wjo/D5rihAzi4dv3T57/oXLw72edcsSWycJOL2D3wgZfCbXJpmslI5Xqb5v4KIB2o16SXkIKK1SJLE9mp9qlDyDbaZMhd87s+M2bBfu6JEPHbccRZxLFPmi/J6/efh7NlHkHLnA+B4t+7Ow5ekWrXQWtxqzCrbbP5POHfuMTbN/wkA76vIDGgtAXA+58g4PGLOSfnktvFZwNegtej0LvRBFaz2zevKzZcHXbNOyLdtu0ukpWuhtRhbvHi/v9i8iQkGMwXEJp+cLIJK5Rn9teEBGOPwoN2J7raIkXurDEO2zXQC8+d/AlqLsZUri/29+ANaq3FjVrEtvkRCMLH7p36tK60L5q2sg2U4tAVEiMXB7NmBTdMfjK/QX43jWO73zWOMG+jupgljMsnuUmYGCP/cf8nwce0b/1A+V0TqPTZNAfC/dms9a7RWs/uwZmkUcP3XXx84uHeBGYLU1aPGFIeCdbVbwdoek2K8YnoHiT41duW7twwA4kCS1pIksSDiW4yZcHn2dCacDRS/BgCMjDwg98MY4xYMDx8P4CxmJiHpk2NLluStk7vfn2FeTw+DmRzwMZemJIPg8RDiGe3cFC8lB4VpC17rCjl+kcsLEPH1AKi9ebK/tB88PH/+F7Itm5/FhJdms2WzJWiMQ9jKWo3ih8VU/abwiCNOLEP+PYi4ZTXtnXVljMMf//iycPbsU/KtW3/R4OILYKbRXe0MPsxQu9wZJHL9V1xxhGs2FxWNBkHg6wBo3kRPpy44rVmx4tZdbXnHPT2UAJDWni7CcE7RaDhB9D8AMDoxwZ3YsXLnX/0T2zX1+3DO7Mdmk1PPBPCdXdWrHSaIAa0VADWg9f6Jxd7Wu2lNMIatED1KqhOL+tRmF4Y/AMCjnckB41bYYnRvtssPBQaAabdN62ucc09ndud1a/1fo7VaDmNoT99tFHDxyIi8ff36C6bje/I9E2YwGwDUKFDsQ77Bga+TaYHkzgjWdIEjI8seK6Sa5xrNzbIUTgDgZCR2HXKauF3UmsSxe/AibwsHM3fLMIRtZneHXaXbW2aa68Sxf2YumOqrmZ+TEI8F26dsd1kPS3uHQMyNlnVSHEDx6t7ffIAj554sZ1Vgt21Zv2bp0vsAUCerB+JWmGHGC/APAq2bnFLga9i67efhnNlPpanJl4Io2VPMr/3vd2j9oqBr1qJ0y5Y7BPiGdorDPj3VhNg2Ojh4YOukkxZW27pxzPNUFMJae/fjxsc339pa2OhgZXay5y3UYyEESPC9N1100WSnnpLtGwaMO0EEInr0rjKSH/lixcRFASbq6TXmFeRIsuB9cxEcMUmprM1uWWvMb/c2IViQfLRQCsT0+5bAiE6mlzzCUlW4JTxZrx66joT4uLPufGj9hT1ZpdNrnYlrtQtFEIBIXjdWW17fF+uKmYmdg3Pu2b3GRPu1TgAIIsrqwffWXXHxpl2V4OxXHpZAUSIhAObGQ3XhmTkiIjAobX0x6vCTst4+zp5KRx7BeiVdmkKq4CWqUnnJ/lTFO+cQdHWhfs8f3w7gA+1cn73QuTIIgJi+Dgcav3qkM1qrWRhDdrL8uYy2Lg+6us7ob+bPHdNLv7MrK6v9971CPDcod/11umXLHwJ2nwQzjQJ2b9c7AYKzDEFUeqeIonfud/cEIeB489MB/ARxLLAP2rJbwXJQTeEcQFTpSJeF/fJUKGVmECja4andQdFylfZxHuAOH0YwsRVRhLzZ+O9sy7b/AKwSQth9EyzivD6lBPGqHdyXPV9fh2ar+LhyWLvk+5C60boXp/prtQ+KKHpPPlV/F4Dv7MrK2v73li8UpQjUrL//FmO2DgD7lDrCgKMwRD41eTWa2Y/3Z520nlLk4H6xP+EdtbuiSzh1n8syMPP8X69ffySA+ztayb+bGNYO8f974RzA7tjTa7XZtwBbO/EZ2heRQY8BM5jo3nYiY3K43QRMTEoBRL8Yrw1+ZSZrwXZy6HtdUQCOH7dDrAk+hrUbNzeOHQASzeZ/Zps3XyRL0fN6jXnauNY/ebBhsb1hgDHPkGH0vHTz5nsj5o/vq3XVeqgzCQEAPxo3g189mOtkT0F3hjFwyH5PBd0no+iYIs96ANwYJ4noRGuLdnA12V3qwfTLJlyWAUIcZ519EoDVcbV6oJ+BYIzr17rCjB52DDj88rB2SZjBzNtrCRsbN9p9TRXZsH497e0uYXun1zHfZptNMND91IsvfvTPL7/83k627XlElltNpzKoUWP+1DtY+2jQ1XWJ3dg8D8BPuh+UgN3+s3DuAlUuk2s0P3zzkNkY9/Tst8fEzLMOeJ10dJeQiKG1WGvM5r5abZWqVM6xm/MX7WSL+IBukVOXLesNZ8+ek9brd6wz5g87BmrbVp5UdKvNsklVqczKpurPB7D6QEUlHhkRSRw7DA+fTqATbbMBAffjBwolDutawgNI3Ny7142MOBAhByZElt0ZzJp1gpwUzwZww/YNkQO8rfsXL1bFox99eqCUyp1bu9aYzTMQA31oYlnT54ekzT+Sbdn8NhmEL1swNNRjBgcntgt+HEtjjOsbGuoXUr0o27JlYxAFHwEzJbUaH0gnkQNeJ+h0pnv731j8t8tzIvBrFlx33dxk/Xo+oGzhOJZgptOGhp4cRKWbifHDUIi/aj0OxY47iFprsWr58jsB/BhETODXbi+4PoCM9A3r1xOI2BXuX2SpBFvkv81nzfrfHXK0PAcpFjNhzCSR+KZQCpbdkk7EsVo5QmyPO+6l0ZwjfuyAr6kgKG/P/3okYIyL41isuvTSO53lT6nZswNRuHcA4HhiggAgbrtcub1AzZol4fijP1269N6BWk0elLkEBzXTfTrlH3kpSPKpyXuCrlnzxaYtF8AY13/P/P2uues/8kjREotlqqsrLBqN/x0bHPwhtBZ4kInabnXB7D7ssoxkFPVsBV4PY1z/4sVqP60rOWpMcdrQUC8J8Uo4RwD+62cXXDDVXuheTQ5WMCZpr8KV+bZtVpbCgQXLzd8lSWJb12K/GtPNm5jgAa0VgS4hKcEOnxhbtuyeeGTkkL1Rd3r6plNwSEC9P9+6NRNKvnqB1o9LksQNaK2SJHELhoZ6RBS+PNuyeZtQ4kPt8pxD9TuLPT0B11188SYCrmR2oECd17tUnzW2cknef/31wb4erFvrcGzlyrx3sPYqEYWvto0GBOQQiHZamJpUq1ZrLcZrta/aLBsVSoGEvKxf68eOrVyZ7/OijmOZxLHr1jp01l0voyjKG40/CuYPtIKQ3ro6qHqVWMSxXD04OMaF/awMIxKK3tt/ySXHjRpT7PP1Zab+JUtUkiR2CzAcVCq92bZtWx3ce3ZVYP9IsLLGzNJf2jz7YnjEEV2C6a0A+L5W+Zp07p3B7NmBs/Y/Vy1ffmc8MiIOZdEWeyphieNYzmb+UDY5dWNQKpVFpD67cNnQgnbnhb1wDykeGZFaazFhTNZnzN+Qkh8VUSRtln50zCz/drtB306vSUs8OQzeYhvNKRlFj2Yhv7Do3e8+etSYon/x4mCPn4GZBrRWSBKLWo1KJD4homgROwtBePuYMffHSSIeSU/fQ4bubobWgkJ1YT45eXdQLj/WhaUvnXzZZft+fYl4bOXKvK9WO1cF4UUMAOwuXGvMbx+p13f7ppWU1+aTU46k+OdFWh87Uavlp2p9Ekn1mnzr1rpU6n0ADnnR3tMTjJPuboYxdsHw8GuKqalR2dX1REbj233GvGlU6y/t2EANO9kRSKpV2xajXmP+FSSuCiqVcjY5+f05wNv1gxve7/wpIpOlSycWav2PyCmRUXSaBb67cGjoH8cGB9fubjbhKOBA5EaB4nStH1MIdb0Mg78FEfJ6Y3jNUC3Z1xwzIaUc0FrdB4hjtHb7HTTdixuoE3VbrdmQ9mDUEu5z7VgrVmmWLbunb/nyv7dp+s2gUj6DGs3v9Q0NvXFscHBsd9d33sQEJ9PN/YpTz7+6K5zTXAElzxNhiGxy2wfWGHP9Q5VDeJDMVKu1FkbrW/sGB78dHnX0Oc0tmxeDaEhp885wzpxS808bPzY+VLsjjmOZdKDImWdonbT14sB6uv95Qd11mtbPLxqNLwSVykLbbH6xz6z4LxC/f/Xg4NiudgvOed/7ovs2bz7bAe9UUek5JCTyqfpX6lOTrx2/+urmKDPtqYK+HdMYNebzvcv0q8H8MdXVtbCYmvpRv1nx3sIV/77WmN/uyqVbpPWxVoi/L0DvUpXy8S7LYLPcrBmq1fZjMbNl3jTTuyM0vVvKJMS2UT2zdVvtYzFQP+Bawv3ybIzDyIhcXa3+qE/rl1jGZ4JZXQvyyW0/6jMr3s+u+Ni4Mbfv6vqeqfVROdGLQc3zZaV8iisK5JNT16wx5l2Y7qLpHoqcob3OgjvA923HegUF17g0PYcsv+HUZcu+CkGvzrZty6HEtQDowMvOpteJELxtdNA8fGoJd7qgtBarjPl1/0UXPSsHX0Uk/l84Z87r88ltr++tmZuJ8RMmvg0sthA7yQLzCHjqhk2bnyFLpScHUYRscnIrXHblar388ukuons/Nacd0xg15oZerW+nRuO9qlx+Bim13G3den7fYO1GFriFhPgNF64hBEqO6QSA+yzRWcGs2UeDGXm9/itid+G40V/GblzR3d7defGBvlptC5gItG+LjcFOBmHosuLrq83gyK4sTAcoVxQEV5zXp81LmVmSILePtxeLQCpXFOtX12pX7/p8O+XynATjxX3aPHq/jrXH8JJbPm7M3bv8DNNth2VSrX6/V+tn5vX6+2RU+lsZRRdlW7ac11czN4LxU4b7NYimmEUkyB3PwMIU9NfBrK7jiASKev23tsiXrjHmMzudmnMgfe+JiDvdlXb6PUUnWs+sQvH93npxqyyXF6HR/Lwql+cUU5OfGzfmFx2xrtgpLgpiJ87r0+ZlHVsnDCYhJFu7gf5497KxlSvzAx/z1RKtMWO2AFjSr/Uns23b3kLgF4SzZp0pguDM1oVtXwcAgG02UTSbd7o8+6Jg/vAqPXgbANrXEV9t0Wot6lVxHA/cccopryPgjUT0zPDII84hIc+ZlgQGCWovNBSTk8inJteQw6cU24/eYszW/enh7oBCgK0Iw1e0Mn7345o7qK4uNIstWwCM/HDazXE7y3VxeW5JymfLIHj2ft5kUFGEdOvWnwK4endfzOW5JaJTZBSdMhNPxrRprwNw9+5Kn5I/i9btAF7YZ4b/zuXZEiJ6TjB79tkk5dnT55ABMT1rjZlR1OsopuoTQtCnxdTU9WNXXPGnTrk/O14Pds7SPnY22ItrZDthqcQ9PZRUq1booauY+bMk6PE2TeuE4Krpjx/vGPHa73PgisKSEM+RQdDRpGUKAuSTk/fNPu44DSDv3ORnZkK1ur1gsX94+DhybpFlOlWwPZGZZkPAMfMmIcTtkHJNpNSqmy66aNvMTX6+9KkO9jQIPpkZxwEoESFlhw0E9ytIOfbEk09e0z7u/k5+PlWpEwWzUtbaTKn9emqTUhwAQjWbm282ZuOuniQLhoePLwVBxdbr+30sAAiVIt62rTF22WX37GpI7KLLLjsawNFMVGQzNPk5mDfvD3vdVltrgVqN2w+0hUNDfyUtFrHgbmY+HqAKGDmI7hOgXyGUqxtpOj5hTNaxNbaT6dilIDgm3bZt88+M2dCJN+6//vrA3nvv45S19vETE7/rSFY+M/XWak9EFMFtSYu1V5rfduoaLhgePp6CoKIOcE3ujFLLIFi1bNkfOjTV+i9rtOJdD1zcaf5Th9vT0t6MafqLz+AHTRwy7Ov18te3Q0bJI/rLMFOcJGLHOYDAnxvwzevp4d0VN6NDRdQ77iDtOJdwhx25A49ldFJwd7AgdmnJTrtPM38sMEHXaKZzhjp5fR+wxqZ3QWe6uJmgNe35XO7nmupkysWO67ST79vJNTkT68Tj8Xg8Ho/H4/F4PB6Px+PxeDwej8fj8Xg8Ho/noeP/A/yR5Sx30MjdAAAAAElFTkSuQmCC",   /* dark logo for PDF covers */
  pdfAccent:[50,128,129],   /* PDF accent color: red, green, blue */
  photoUrl:"", logoUrl:"data:image/png;base64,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URRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFObqQQ7mYZKi3TFEURTkEvIhQb4OiKIpy7FhIJEVESHIcae2jiKKNcM4BFL19iqIoyj6khYW+EAxeLWPTN5EMRMQf6K+iQ3gHIghaCMMQ1gKB6pGiKIqyDzxzjfAEksTrDVEURVE0qUFRFEVRNKlBURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRlEchKvRHJfb+XCATgqN6g/bVbRKjdR9H+qShHgSAVAyUo3sOLiN/3dRBgWwhsIQDu77oVHuD9drv9DeziuhC5mPrlnADIy0LgAgCXQ+RCN0KTYf8+QURGsl2r3ZSl7s+LH1cUYPuSjqsRuq+HdG/JrQFwcb/dixqrxWcNhv7Gr+J8FA59Zne8j4FD7rQkw7v+fltEzq4hGxvJ5ibWauu4Y8f4/v5+vxbVcrX7ssvCfbb7xhvLrFanyeYJ+WNuLXldaR/tDnPhUJSVHFeMOTe3ls2dRf+sTvOWW8YW+/fKEXp4lNG0kPort76Ck7smkUQPRxQ9Bh73g/AMQE4AOVG8rwHQgAR3Av5mBNFVsPy2jE3fNDzJL/fKu2i39FWc7fZJKJtHwvtfhwT3AnAqyA0AyhAhyBSCKiB3gLwBgXwHUfw9kandQysTLNWqgGSIXu2RGA/GYXwP8frviYgdiUGaNR6BmGthjcVMdpWcemp3JNqVzjwIpYlNSJLVWZlFIBCFIKpSWveDpR1XtXVI/SMg8hiI3BvA6SBPADBWjKsMQB2COyFyI6Lou0jsd2V8/S376u+Hdl+r90dQOglIHOxhzh1RlP+09gju7VgIb2akvP5HB7t3IkImM/dEeeIsWAtk9jqZPGFn/7l9CbeIeCbVpyIsPQHwhPVfk/F1V/SfW1EBbOxYh8l1bwSkBO96aNp3yaZNrf21f35szj0cEk3D2lUcA2MhfLZLyht+uhoukvzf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",
  leadEndpoint:"",          /* relay URL that accepts JSON (see lofty/relay-example). Empty = email fallback */
  leadEmail:"",             /* where the fallback email goes. Empty = agent email */
  agentKey:"dao-ly",        /* opaque id the relay uses to find the agent. Not a secret */
  mode:"both",              /* "seller", "buyer" or "both" */
  showDraftNotice:false,    /* true shows a "Draft for review" bar on every view. Off by default. This does not mean compliance has signed off. */
  complianceCleared:false,  /* Records whether written compliance sign-off exists (RESPA Section 8 co-marketing review; Fair Housing wording). Leave false until it does. Flip to true only after written compliance sign-off (RESPA Section 8 co-marketing review; Fair Housing wording). Set it in window.APPRAISAL_PREP_CONFIG, not in the link */
  showFinancing:true,       /* false hides the Get financing info step */
  heroImageUrl:"",          /* big photo for the home page. Empty shows the house drawing */
  loadFonts:false,          /* true loads fontUrl by script, with the system fonts as fallback. Off by default: no outside requests */
  fontUrl:"",                /* set to the LRG font stylesheet address once the real fonts are confirmed */
  /* Financing card. Edit here only. This is the one place a lender is named. */
  lender:{name:"Alan Blood",nmls:"103895",company:"Summit Home Loans",companyNmls:"1790749",
          phone:"801-706-2802",email:"alanblood@summithomeloans.com",address:"375 N Main St. Suite 201, Kaysville, UT 84037",
          /* Everyone listed here appears on the financing card and receives the request. Remove "people" to show one lender. */
          people:[
            {name:"Alan Blood",title:"Mortgage Advisor | Managing Partner",nmls:"103895",phone:"801-706-2802",email:"alanblood@summithomeloans.com"},
            {name:"Dillan Lewis",title:"Mortgage Advisor | Lending Manager",nmls:"1337516",phone:"801-678-5347",email:"dillan@summithomeloans.com"}]}
};
const PLACEHOLDER_AGENT="Your agent";
const CONSENT_VERSION="2026-12-01-v3";

/* Option lists. Shape: {v: stored value, l: plain label, o: official report term (optional), confirm: reason to check (optional)}.
   Anything with "confirm" is listed on the For agents page as "to confirm". Reorder, rename or add freely. */
const OPTIONS={
 lowCeil:[{v:"7",l:"7 ft or more everywhere"},{v:"65",l:"6 ft 6 in to under 7 ft"},{v:"6",l:"6 ft to under 6 ft 6 in"},{v:"5",l:"5 ft to under 6 ft"},{v:"u5",l:"Under 5 ft"},{v:"?",l:"Not sure"}],
 lowH:[{v:"65",l:"6 ft 6 in to under 7 ft"},{v:"6",l:"6 ft to under 6 ft 6 in"},{v:"5",l:"5 ft to under 6 ft"},{v:"u5",l:"Under 5 ft"}],
 /* Checked against Appendix F-1 URAR Reference Guide v1.4 (fields 10.038, 10.039, 10.041, 10.043, 10.045-10.049, 8.033, 13.003). Each kitchen and bathroom takes three statuses. Overall bathrooms and flooring take four. */
 updateStatus:[
  {v:"none",l:"Not updated",o:"Not Updated"},
  {v:"part",l:"Partly updated",o:"Partially Updated"},
  {v:"full",l:"Fully updated",o:"Fully Updated"}],
 updateOverall:[
  {v:"none",l:"Not updated",o:"Not Updated"},
  {v:"mod",l:"Moderately updated",o:"Moderately Updated"},
  {v:"sig",l:"Significantly updated",o:"Significantly Updated"},
  {v:"full",l:"Fully updated",o:"Fully Updated"}],
 timeFrame:[
  {v:"lt1",l:"Under 1 year ago",o:"Less than 1 year"},
  {v:"1to5",l:"1 to 5 years ago",o:"1-5 Years"},
  {v:"5to10",l:"5 to 10 years ago",o:"5-10 Years"},
  {v:"10p",l:"10 or more years ago",o:"10 or more years"}],
 roofAge:[
  {v:"lt1",l:"Under 1 year",o:"Less than 1 year"},
  {v:"1to10",l:"1 to 10 years",o:"1-10 years"},
  {v:"10to20",l:"10 to 20 years",o:"10-20 years"},
  {v:"20p",l:"More than 20 years",o:"More than 20 years"}],
 driveSurface:[{v:"asphalt",l:"Asphalt"},{v:"brick",l:"Brick"},{v:"concrete",l:"Concrete"},{v:"cobble",l:"Cobblestone"},{v:"dirt",l:"Dirt"},{v:"gravel",l:"Gravel"},{v:"other",l:"Other"}],
 condition:[
  {v:"new",l:"New or like new",o:"New or like new"},
  {v:"typ",l:"Normal wear",o:"Typical wear and tear"},
  {v:"dmgf",l:"Worn or damaged, but it works",o:"Damaged and functional"},
  {v:"dmgn",l:"Damaged and does not work",o:"Damaged and nonfunctional"}],
 condFin:[
  {v:"new",l:"New or like new",o:"New or like new"},
  {v:"typ",l:"Normal wear",o:"Typical wear and tear"},
  {v:"dmgf",l:"Worn or damaged, but it works",o:"Damaged and functional"},
  {v:"dmgn",l:"Damaged and does not work",o:"Damaged and nonfunctional"},
  {v:"nofin",l:"No finish",o:"No Finish"}],
 yn:[{v:"y",l:"Yes"},{v:"n",l:"No"}],
 permit:[{v:"y",l:"Yes, permitted"},{v:"n",l:"No permit"},{v:"nr",l:"Not required"}],
 fixStatus:[{v:"fixed",l:"Already fixed"},{v:"will",l:"I plan to fix it"},{v:"no",l:"I won't fix it"}],
 sections:[
  {v:"Site",l:"Yard and lot"},{v:"Dwelling Exterior",l:"Outside the house"},{v:"Unit Interior",l:"Inside the house"},
  {v:"Outbuilding",l:"Garage, shed or shop"},{v:"Vehicle Storage",l:"Parking and garage"},{v:"Subject Property Amenities",l:"Pool, deck and extras"}],
 propType:[{v:"sfr",l:"Single-family"},{v:"town",l:"Townhome"},{v:"condo",l:"Condo"},{v:"multi",l:"2 to 4 units"},{v:"mfg",l:"Manufactured home"}],
 levels:[{v:"1",l:"1 story"},{v:"1.5",l:"1.5 stories"},{v:"2",l:"2 stories"},{v:"2.5",l:"2.5 stories"},{v:"3",l:"3 stories"},{v:"split",l:"Split level"},{v:"bi",l:"Bi-level"},{v:"tri",l:"Tri-level"}],
 occupancy:[{v:"owner",l:"I live here"},{v:"tenant",l:"A tenant lives here"},{v:"vacant",l:"Empty"}],
 reason:[{v:"sale",l:"Selling"},{v:"refi",l:"Refinancing"},{v:"other",l:"Something else"}],
 areaSource:[{v:"me",l:"I measured"},{v:"plans",l:"Builder plans"},{v:"appraisal",l:"An earlier appraisal"},{v:"county",l:"County record"},{v:"listing",l:"The listing"},{v:"pro",l:"A professional measured"}],
 nsReasons:[
  {v:"low",l:"Ceiling under 7 ft"},{v:"slope",l:"Sloped ceiling: less than half of the floor reaches 7 ft",confirm:"Check the ceiling rule with your appraiser."},
  {v:"duct",l:"Duct or beam under 6 ft 4 in",confirm:"Check the ceiling rule with your appraiser."},
  {v:"access",l:"Reached only through unfinished space"},{v:"stairs",l:"Attic or loft without permanent stairs"},{v:"heat",l:"No heating or cooling"},{v:"other",l:"Other"}],
 bathType:[{v:"full",l:"Full bath"},{v:"threeq",l:"Three-quarter bath",confirm:"Check how your appraiser counts a three-quarter bath."},{v:"half",l:"Half bath"}],
 kitchenWork:[{v:"cab",l:"Cabinets"},{v:"ctr",l:"Countertops"},{v:"flr",l:"Flooring"},{v:"app",l:"Appliances"},{v:"sink",l:"Sink and faucet"},{v:"lite",l:"Lighting"},{v:"lay",l:"Layout or walls"}],
 bathWork:[{v:"tub",l:"Tub or shower"},{v:"van",l:"Vanity and sink"},{v:"toi",l:"Toilet"},{v:"tile",l:"Tile"},{v:"flr",l:"Flooring"},{v:"fix",l:"Fixtures"},{v:"lay",l:"Layout or walls"}],
 roofMat:[{v:"asph",l:"Asphalt or composition shingle"},{v:"tile",l:"Tile (clay, ceramic or concrete)"},{v:"metal",l:"Metal"},{v:"slate",l:"Slate"},{v:"shake",l:"Wood shake"},{v:"solar",l:"Solar shingles"},{v:"flat",l:"Flat (tar and gravel, or rubber membrane)"},{v:"other",l:"Other"}],
 wallMat:[{v:"brick",l:"Brick"},{v:"stucco",l:"Stucco"},{v:"vinyl",l:"Vinyl siding"},{v:"wood",l:"Wood siding"},{v:"fc",l:"Fiber cement"},{v:"stone",l:"Stone"},{v:"other",l:"Other"}],
 winType:[{v:"vinyl",l:"Vinyl"},{v:"wood",l:"Wood"},{v:"alum",l:"Aluminum"},{v:"mixed",l:"Mixed"}],
 foundType:[{v:"conc",l:"Poured concrete"},{v:"block",l:"Block"},{v:"stone",l:"Stone"},{v:"slab",l:"Slab"},{v:"crawl",l:"Crawl space"},{v:"piers",l:"Piers"}],
 heat:[{v:"gas",l:"Forced air (gas)"},{v:"pump",l:"Heat pump"},{v:"boiler",l:"Boiler or radiant"},{v:"elec",l:"Electric baseboard"},{v:"wood",l:"Wood or pellet stove"}],
 cool:[{v:"central",l:"Central air"},{v:"evap",l:"Evaporative cooler"},{v:"mini",l:"Mini-split"},{v:"none",l:"None"}],
 whType:[{v:"tank",l:"Tank"},{v:"tankless",l:"Tankless"}],
 amps:[{v:"60",l:"60 amp"},{v:"100",l:"100 amp"},{v:"150",l:"150 amp"},{v:"200",l:"200 amp"},{v:"400",l:"400 amp"}],
 plumbMat:[{v:"copper",l:"Copper"},{v:"pex",l:"PEX"},{v:"cpvc",l:"CPVC"},{v:"galv",l:"Galvanized"},{v:"mixed",l:"Mixed"}],
 hazards:[{v:"alu",l:"Aluminum branch wiring"},{v:"poly",l:"Polybutylene plumbing"},{v:"knob",l:"Knob-and-tube wiring"},{v:"panel",l:"Federal Pacific or Zinsco panel"},{v:"galvp",l:"Galvanized supply pipes"}],
 floors:[{v:"hard",l:"Hardwood"},{v:"engw",l:"Engineered wood"},{v:"lam",l:"Laminate"},{v:"vinyl",l:"Vinyl or vinyl plank"},{v:"tile",l:"Ceramic tile"},{v:"marble",l:"Marble"},{v:"carpet",l:"Carpet"},{v:"conc",l:"Finished concrete"},{v:"sub",l:"Subfloor only, no floor covering"},{v:"other",l:"Other"}],
 /* Quick checks for problems. health:true marks safety and health items that sort first in the packet. */
 problems:[
  {v:"rail",l:"Missing handrails or guardrails",sec:"Unit Interior",act:"Install handrails or guardrails where they are missing",health:true},
  {v:"detect",l:"Missing or old smoke or carbon monoxide detectors",sec:"Unit Interior",act:"Replace or add smoke and carbon monoxide detectors",health:true},
  {v:"wire",l:"Exposed wiring or open electrical boxes",sec:"Unit Interior",act:"Have an electrician fix exposed wiring and open boxes",health:true},
  {v:"water",l:"Water stains, mold or moisture",sec:"Unit Interior",act:"Find the source of the moisture, fix it, and write down what you did",health:true},
  {v:"hvac",l:"Heating or cooling that does not work",sec:"Unit Interior",act:"Get the heating or cooling working",health:true},
  {v:"paint",l:"Peeling or chipping paint",sec:"Dwelling Exterior",act:"Scrape and repaint peeling paint, lead-safe if the home was built before 1978",health:true,note:"On a home built before 1978, peeling paint may need lead-safe handling."},
  {v:"pump",l:"Radon or sump system that is missing or not working",sec:"Site",act:"Fix or install the radon or sump system",health:true},
  {v:"roof",l:"Roof leaks or damaged roofing",sec:"Dwelling Exterior",act:"Repair the roof leak"},
  {v:"found",l:"Foundation cracks or settling",sec:"Dwelling Exterior",act:"Have a structural engineer look at the foundation"},
  {v:"rot",l:"Rotted wood, siding or trim",sec:"Dwelling Exterior",act:"Repair the rotted wood"},
  {v:"glass",l:"Broken or fogged windows",sec:"Dwelling Exterior",act:"Replace the broken or fogged windows"},
  {v:"grade",l:"Water pooling near the house",sec:"Site",act:"Fix the drainage so water moves away from the house"},
  {v:"floor",l:"Damaged flooring",sec:"Unit Interior",act:"Repair the damaged flooring"},
  {v:"nofloor",l:"Rooms with no flooring or bare subfloor",sec:"Unit Interior",act:"Finish the flooring in rooms with bare subfloor"},
  {v:"outb",l:"Damaged garage, shed or other building",sec:"Outbuilding",act:"Repair the damaged outbuilding"}],
 doneBy:[{v:"pro",l:"A contractor or company"},{v:"me",l:"Me or family"},{v:"prev",l:"A previous owner"}],
 proofTypes:[{v:"inv",l:"Invoice or receipt"},{v:"permit",l:"Permit and final inspection"},{v:"insp",l:"Inspection report"},{v:"photo",l:"Photos of the finished work"},{v:"warr",l:"Warranty"}],
 inspTypes:[{v:"home",l:"Home inspection"},{v:"roof",l:"Roof"},{v:"sewer",l:"Sewer line scope"},{v:"radon",l:"Radon test"},{v:"pest",l:"Pest or termite"},{v:"struct",l:"Structural engineer"},{v:"elec",l:"Electrical"},{v:"hvac",l:"Heating or cooling service"},{v:"chim",l:"Chimney"},{v:"other",l:"Other"}],
 inspResult:[{v:"clean",l:"Nothing found"},{v:"fixed",l:"Items found and fixed"},{v:"open",l:"Items found, not yet fixed"}],
 workKind:[{v:"replaced",l:"Replaced"},{v:"repaired",l:"Repaired"},{v:"added",l:"Added or upgraded"}],
 workItems:[{v:"Roof"},{v:"Windows"},{v:"Heating or cooling"},{v:"Water heater"},{v:"Electrical panel or wiring"},{v:"Plumbing"},{v:"Flooring"},{v:"Kitchen"},{v:"Bathroom"},{v:"Basement finish"},{v:"Addition"},{v:"Deck or patio"},{v:"Exterior paint or siding"},{v:"Landscaping or sprinklers"},{v:"Other"}],
 outbuildings:[{v:"gar",l:"Detached garage"},{v:"shop",l:"Shop or workshop"},{v:"shed",l:"Shed"},{v:"barn",l:"Barn"},{v:"adu",l:"Guest house or apartment (ADU)"},{v:"other",l:"Other building"}],
 aduEntry:[{v:"out",l:"Outside door"},{v:"in",l:"Through the main house"},{v:"both",l:"Both"}],
 parking:[{v:"att",l:"Attached garage"},{v:"built",l:"Garage built into the house, including a basement garage"},{v:"det",l:"Detached garage"},{v:"car",l:"Carport"},{v:"rv",l:"RV or boat parking"}],
 amenities:[{v:"pool",l:"In-ground pool"},{v:"apool",l:"Above-ground pool"},{v:"spa",l:"Spa or hot tub"},{v:"deck",l:"Deck or patio"},{v:"porch",l:"Covered porch"},{v:"fire",l:"Fireplace"},{v:"spk",l:"Sprinkler system"},{v:"fence",l:"Fenced yard"}],
 solarOwn:[{v:"owned",l:"Owned"},{v:"fin",l:"Financed"},{v:"lease",l:"Leased"}],
 certs:[{v:"es",l:"ENERGY STAR",confirm:"Check the list of energy ratings."},{v:"hers",l:"HERS rating"},{v:"hes",l:"Home Energy Score"},{v:"leed",l:"LEED"},{v:"other",l:"Other"}],
 efficiency:[{v:"batt",l:"Battery storage"},{v:"ev",l:"EV charger"},{v:"insul",l:"Added insulation"},{v:"effwin",l:"Energy-efficient windows"},{v:"hp",l:"Heat pump"},{v:"tankless",l:"Tankless water heater"}],
 mitigation:[{v:"seis",l:"Seismic bracing or retrofit"},{v:"fireroof",l:"Fire-resistant roof"},{v:"defend",l:"Defensible space"},{v:"impact",l:"Impact-resistant windows or shutters"},{v:"vents",l:"Flood vents"}],
 accessibility:[{v:"ramp",l:"Entry ramp"},{v:"stepfree",l:"Step-free entry"},{v:"wide",l:"Wide doorways"},{v:"grab",l:"Grab bars"},{v:"rollin",l:"Roll-in shower"},{v:"lift",l:"Stair lift or elevator"},{v:"main",l:"Bedroom and bath on the main level"}],
 otherSafety:[{v:"drain",l:"Drainage or sump system"},{v:"radon",l:"Radon mitigation system"},{v:"gen",l:"Backup generator"}],
 water:[{v:"city",l:"City or district water"},{v:"well",l:"Private well"},{v:"shared",l:"Shared well"},{v:"irr",l:"Has irrigation water or shares"}],
 sewer:[{v:"city",l:"City sewer"},{v:"septic",l:"Septic system"}],
 road:[{v:"pub",l:"Public street"},{v:"priv",l:"Private road"},{v:"shared",l:"Shared driveway or road"}],
 broadband:[{v:"cable",l:"Cable"},{v:"fiber",l:"Fiber"},{v:"dsl",l:"DSL"},{v:"fw",l:"Fixed wireless"},{v:"sat",l:"Satellite"},{v:"none",l:"None"}],
 nearby:[{v:"road",l:"Busy road"},{v:"rail",l:"Railroad"},{v:"power",l:"Power lines"},{v:"comm",l:"Business or commercial property next door"},{v:"water",l:"Stream, canal or lake"},{v:"open",l:"Open space or trail"}],
 views:[{v:"mtn",l:"Mountain"},{v:"water",l:"Water"},{v:"city",l:"City"},{v:"golf",l:"Golf course"},{v:"open",l:"Open space"}],
 rentStatus:[{v:"leased",l:"Leased"},{v:"mtm",l:"Month to month"},{v:"vac",l:"Vacant"}],
 rentUtil:[{v:"tenant",l:"Tenant pays all"},{v:"some",l:"Owner pays some"},{v:"all",l:"Owner pays all"}],
 goal:[{v:"buy",l:"Buy my next home"},{v:"sell",l:"Sell first"},{v:"refi",l:"Refinance"},{v:"explore",l:"Just exploring"}],
 finTime:[{v:"now",l:"Now"},{v:"1-3",l:"1 to 3 months"},{v:"3-6",l:"3 to 6 months"},{v:"6-12",l:"6 to 12 months"},{v:"explore",l:"Just exploring"}]
};
/* Paper trail the seller may have on hand. ask = where it usually comes from. */
const DOCS=[
 {v:"permits",l:"Permits and final inspections",ask:"City or county building office, or your contractor"},
 {v:"invoices",l:"Invoices and receipts for projects",ask:"Your contractor, email or bank records"},
 {v:"warranty",l:"Warranties",ask:"Your contractor or the manufacturer"},
 {v:"inspect",l:"Inspection reports",ask:"The inspector, or the closing file from when you bought"},
 {v:"floorplan",l:"Floor plan or measurements by level",ask:"Builder, county record or an earlier appraisal"},
 {v:"apprais",l:"An earlier appraisal",ask:"Your lender from that loan"},
 {v:"lease",l:"Leases and rent records",ask:"Your own files"},
 {v:"hoa",l:"HOA dues, fees and rules",ask:"Your HOA manager"},
 {v:"solar",l:"Solar agreement or loan terms",ask:"Your solar company"},
 {v:"energy",l:"Energy certificate or rating",ask:"The rater or builder"}];
/* Each item a buyer can rate. [id, label, hint, risk, question] */
const BUY_SECTIONS=[
 {id:"out",t:"Outside",items:[
  ["drain","Water around the house","The ground slopes away from the house, and no water pools near the foundation.",1,"Has water ever come into the basement or crawl space, and what was done about it?"],
  ["roof","Roof","Look for missing or curling shingles, a sagging line, and stains on the ceilings below.",1,"How old is the roof, and are there repair or replacement records?"],
  ["gut","Gutters and downspouts","Loose, clogged, or dumping water against the wall.",0,""],
  ["side","Siding, trim and paint","Rotted wood, peeling paint and gaps. Peeling paint on a home built before 1978 is a common repair request.",1,"When was the outside last painted, and was the home built before 1978?"],
  ["win","Windows and doors","Broken glass, fogged panes, and doors that stick or won't lock.",1,"Which windows have been replaced, and when?"],
  ["found","Foundation","Cracks wider than a pencil line, stair-step cracks, and doors that no longer close.",1,"Has a structural engineer looked at the foundation, and is there a report?"],
  ["deck","Decks, porches and railings","Soft or rotted boards, and missing handrails or guardrails.",1,"Did the owner get permits for the deck or porch?"],
  ["site","Driveway, walks and retaining walls","Heaving, large cracks and leaning walls.",0,""],
  ["outb","Garage, sheds and other buildings","Condition, a working garage door, and signs someone turned a space into living space.",0,"Is any other building used as living space, and does it have a permit?"],
  ["pool","Pool or spa","The equipment works, there are no cracks, and the fence is safe.",0,""]]},
 {id:"in",t:"Living areas",items:[
  ["walls","Walls and ceilings","Water stains, cracks, bubbling paint and a musty smell.",1,"Where has the house leaked, and what repairs followed?"],
  ["floor","Flooring","Damaged boards, soft spots and trip hazards.",0,""],
  ["stairs","Stairs and handrails","A handrail on any stairs with several steps, and solid steps.",1,""],
  ["detect","Smoke and carbon monoxide alarms","One in each bedroom and on each level, and they work.",1,""],
  ["odor","Smells","Mold, smoke, pets or sewer.",0,"Has the home had mold, smoke or pet damage?"],
  ["doors","Interior doors and windows","They open, close and latch.",0,""]]},
 {id:"kit",t:"Kitchen",items:[
  ["kcab","Cabinets and counters","Damage, swelling under the sink and loose doors.",0,""],
  ["kapp","Appliances","Turn each one on, and note any that don't work.",0,"Which appliances stay, and how old are they?"],
  ["kplum","Sink, faucet and plumbing","Leaks under the sink, slow drains and low pressure.",0,""]]},
 {id:"bath",t:"Bathrooms",items:[
  ["bfix","Toilets, taps and tubs","Running toilets, leaking taps and a tub that drains slowly.",0,""],
  ["btile","Tile, caulk and floors","A soft floor near the tub or toilet, cracked tile and black caulk.",1,"Has any bathroom had water damage or a leak?"],
  ["bvent","Fan or window","A working fan or window, and no mold on the ceiling.",0,""]]},
 {id:"low",t:"Basement and attic",items:[
  ["ceil","Ceiling height in finished rooms","Finished rooms with ceilings of 7 feet or higher usually count as regular living space. Lower rooms are listed separately.",0,"How high are the ceilings in the finished basement or attic rooms?"],
  ["moist","Moisture in the basement","Stains, white mineral deposits, a dehumidifier running and a musty smell.",1,"Has the basement ever taken on water?"],
  ["egress","Basement bedroom windows","A bedroom below ground needs a window big enough to climb out of.",0,""],
  ["access","How you reach finished rooms","Finished rooms you can only reach through unfinished space are listed separately.",0,""],
  ["permit","Permits for finished space or additions","Ask for the permit and the final inspection.",0,"Did the owner get permits and final inspections for the finished basement, addition or conversion?"],
  ["walkout","Walk-out basement","A walkout basement still counts as basement space, because part of it is below ground.",0,"Does the listing count the walk-out level as main-level space?"],
  ["attic","Attic and insulation","Check access, daylight coming through the roof and wet insulation. A finished attic without permanent stairs is listed separately.",0,""]]},
 {id:"sys",t:"Systems",items:[
  ["hvac","Heating and cooling","Both run. Note the age on the label.",1,"How old are the furnace and air conditioner, and when were they last serviced?"],
  ["wh","Water heater","Check the age on the label, rust, leaks and whether it is strapped to the wall.",0,"How old is the water heater?"],
  ["elec","Electrical panel and outlets","Scorch marks, mixed breaker brands, exposed wiring and open junction boxes.",1,"Has the electrical panel or wiring been updated?"],
  ["plumb","Water pipes and pressure","Check the pipe material in the basement or utility room.",0,"What are the water supply pipes made of?"],
  ["sump","Sump pump and radon system","Present and working. Note where it drains.",0,""]]}
];
const BUY_SHORT={out:"Outside",in:"Living",kit:"Kitchen",bath:"Baths",low:"Basement",sys:"Systems"};
const BUY_FACTS=[["roofAge","Roof age (years)"],["agFin","Finished space above ground (sq ft)"],["bgFin","Finished basement space (sq ft)"],["hvacAge","Furnace or A/C age (years)"],["whAge","Water heater age (years)"]];
const BUY_BASE_Q=[
 "Which finished rooms are above ground, and which are in the basement?",
 "Are the ceilings at least 7 feet high in every finished room?",
 "Which kitchens and bathrooms were updated, and are there receipts or permits?",
 "Is any part of the home rented, or set up so it could be?",
 "Does the seller have permits and final inspections for any finished basement, addition or conversion?"];
/* Words that point to value or price. A soft nudge only. */
const OPINION_RE=/\b(worth|value[sd]?|valuable|appraise[sd]?\s+(at|for)|comps?|comparables?|should\s+(be\s+)?apprais|price[sd]?|overpriced|underpriced|best\s+in|nicest|bargain|dream)\b/i;

/* ================= 2. CORE ================= */
const $=(s,r)=>(r||ROOT).querySelector(s), $$=(s,r)=>Array.from((r||ROOT).querySelectorAll(s));
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const getP=(o,p)=>p.split(".").reduce((a,k)=>a==null?a:a[k],o);
function setP(o,p,v){const ks=p.split(".");let a=o;for(let i=0;i<ks.length-1;i++){const k=ks[i];if(a[k]==null||typeof a[k]!=="object")a[k]=/^\d+$/.test(ks[i+1])?[]:{};a=a[k]}a[ks[ks.length-1]]=v}
const idOf=p=>"f_"+p.replace(/[^a-zA-Z0-9]/g,"_");
const store={
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}
};
const nowYear=()=>new Date().getFullYear();
const todayStr=()=>new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
const isoDate=()=>new Date().toISOString().slice(0,10);
const slug=s=>(String(s||"home").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"home").slice(0,40);
const L=(key,v)=>{const f=(OPTIONS[key]||[]).find(a=>a.v===v);return f?f.l:(v==="?"?"Not sure":"")};
const LO=(key,v)=>{if(v==="?")return "Not sure";const f=(OPTIONS[key]||[]).find(a=>a.v===v);return f?f.l:""};
const has=v=>v!==undefined&&v!==null&&v!==""&&!(typeof v==="object"&&!Object.keys(v).length);
const val=v=>v==="?"?"Not sure":(v==null?"":String(v));
const chipsOn=(key,obj)=>(OPTIONS[key]||[]).filter(o=>obj&&obj[o.v]);
const chipsText=(key,obj)=>chipsOn(key,obj).map(o=>o.l).join(", ");

/* ---------- config: defaults, then saved, then page object, then URL ---------- */
function safeUrl(u,allowData){u=String(u||"").trim();if(!u)return "";if(/^https:\/\//i.test(u)||/^http:\/\/(localhost|127\.0\.0\.1)/i.test(u))return u;if(allowData&&/^data:image\//i.test(u))return u;return ""}
function readCfg(){
  const c=JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  const merge=o=>{if(!o||typeof o!=="object")return;Object.keys(o).forEach(k=>{if(k==="lender"&&o.lender&&typeof o.lender==="object"){Object.assign(c.lender,o.lender);if(o.lender.people===undefined&&(o.lender.name||o.lender.email))c.lender.people=null}else if(k!=="lender"&&o[k]!==undefined&&o[k]!==null)c[k]=o[k]})};
  const q=new URLSearchParams(location.search||""),q2=new URLSearchParams((location.hash||"").replace(/^#\??/,""));
  const g=k=>(q.get(k)||q2.get(k)||"").trim();
  const url={};
  /* new names, then Nov 19 names (an br ph em wb lc le ln lm lp lk nl), then Oct 5 names (a b e p) */
  const map={agentName:["agent","an","a"],brokerage:["brokerage","br","b"],phone:["phone","ph","p"],email:["email","em","e"],website:["site","wb"],license:["license","lc"],photoUrl:["photo"],heroImageUrl:["hero"],logoUrl:["logo"],leadEndpoint:["lead"],leadEmail:["leademail","le"],agentKey:["key","ak"],mode:["mode"]};
  Object.keys(map).forEach(k=>{for(const n of map[k]){const v=g(n);if(v){url[k]=v;break}}});
  const lender={};[["name","ln"],["email","lm"],["phone","lp"],["nmls","lk"]].forEach(([k,n])=>{if(g(n))lender[k]=g(n)});
  if(Object.keys(lender).length)url.lender=lender;
  if(g("nl")==="1"||g("fin")==="0")url.showFinancing=false;
  if(g("fonts")==="1")url.loadFonts=true;
  const fromUrl=Object.keys(url).some(k=>["agentName","brokerage","email","leadEndpoint"].includes(k));
  const saved=store.get("apt:cfg2",null);
  if(!fromUrl&&saved)merge(saved);
  merge(window.APPRAISAL_PREP_CONFIG);
  merge(url);
  if(fromUrl)store.set("apt:cfg2",url);
  c.leadEndpoint=safeUrl(c.leadEndpoint);c.photoUrl=safeUrl(c.photoUrl,true);c.heroImageUrl=safeUrl(c.heroImageUrl,true);c.logoUrl=safeUrl(c.logoUrl,true);
  if(!["seller","buyer","both"].includes(c.mode))c.mode="both";
  /* A different agent never inherits Dao's contact details or LRG artwork. Anything not set for them stays blank. */
  if(c.agentName!==DEFAULT_CONFIG.agentName||c.brokerage!==DEFAULT_CONFIG.brokerage){["phone","email","license","website","photoUrl","heroImageUrl","logoUrl","pdfLogo","agentKey"].forEach(k=>{if(c[k]===DEFAULT_CONFIG[k])c[k]=""})}
  c.demo=g("demo")==="1";
  c.complianceCleared=c.complianceCleared===true;c.showDraftNotice=c.showDraftNotice===true;
  return c;
}
let CFG=null;
const hasAgent=()=>!!(CFG.agentName||CFG.brokerage);
const agentName=()=>CFG.agentName||PLACEHOLDER_AGENT;
const leadTo=()=>CFG.leadEmail||CFG.email||"";
const lenderPeople=()=>{const l=CFG.lender||{};return Array.isArray(l.people)&&l.people.length?l.people:[{name:l.name,title:"",nmls:l.nmls,phone:l.phone,email:l.email}]};
const finTo=()=>lenderPeople().map(p=>p.email).filter(Boolean).join(",");
const joinNames=a=>a.length<2?(a[0]||""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
const agentLine=()=>[CFG.agentName||PLACEHOLDER_AGENT,CFG.brokerage,CFG.phone,CFG.email].filter(Boolean).join(" | ");

/* ---------- state ---------- */
function newSeller(){return{v:2,path:"quick",step:"home",done:{},prop:{state:"UT"},rental:{any:"",rows:[]},lowAreas:[],sqft:{nsReasons:{}},ceil:{},
  kitchens:[],baths:[],floors:{},hazards:{},issues:[],quick:{},work:[],insp:[],outb:{},adu:{},amen:{},amenDetail:{},energy:{},eff:{},mit:{},osafe:{},access:{},
  site:{nearby:{},views:{}},docs:{},photos:{},meta:{},share:{costs:false,permits:true,contact:true}}}
function newBuyer(){return{homes:[],cur:null}}
const S={seller:newSeller(),buyer:newBuyer(),ui:{view:"home",bHome:null,bView:"list",bOpen:{},rmArm:null}};
function loadState(){
  const s=store.get("apt:seller2",null);
  if(s&&s.v===2){const base=newSeller();S.seller=Object.assign(base,s);
    ["prop","rental","sqft","ceil","floors","hazards","quick","outb","adu","amen","amenDetail","energy","eff","mit","osafe","access","site","docs","photos","meta","share","done"].forEach(k=>{if(!S.seller[k]||typeof S.seller[k]!=="object")S.seller[k]=base[k]});
    ["kitchens","baths","issues","work","insp"].forEach(k=>{if(!Array.isArray(S.seller[k]))S.seller[k]=[]});
    if(!Array.isArray(S.seller.rental.rows))S.seller.rental.rows=[];if(!Array.isArray(S.seller.lowAreas))S.seller.lowAreas=[];if(!S.seller.sqft.nsReasons)S.seller.sqft.nsReasons={};
    if(!S.seller.site.nearby)S.seller.site.nearby={};if(!S.seller.site.views)S.seller.site.views={}}
  const b=store.get("apt:buyer2",null);if(b&&Array.isArray(b.homes))S.buyer=Object.assign(newBuyer(),b);
}
let saveT=null,saveOk=true;
function save(){clearTimeout(saveT);saveT=setTimeout(()=>{saveOk=!!(store.set("apt:seller2",S.seller)&&store.set("apt:buyer2",S.buyer));const n=$("#saveNote");if(n)n.textContent=saveOk?"Saved on this device":"Could not save here. Use Save a copy."},250)}
let toastT=null;
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),3200)}
function announce(msg){const a=$("#live");if(a){a.textContent="";setTimeout(()=>{a.textContent=msg},30)}}

/* ---------- Postel: accept messy entry ---------- */
function normNum(s,kind){
  s=String(s||"").trim();if(!s||s==="?")return s;
  if(kind==="year"){const y=s.match(/(1[89]\d\d|20\d\d)/);return y?y[1]:s.replace(/\D/g,"").slice(0,4)}
  if(kind==="zip")return s.replace(/\D/g,"").slice(0,5);
  const m=s.replace(/[,$\s]/g,"").match(/^(\d*\.?\d+)([kKmM])?/);
  if(!m)return s.replace(/[^\d.]/g,"");
  let n=parseFloat(m[1]);if(m[2])n*=/k/i.test(m[2])?1e3:1e6;
  return String(n%1?Math.round(n*100)/100:n)
}
function fmtPhone(s){const d=String(s||"").replace(/\D/g,"").replace(/^1(?=\d{10})/,"");if(d.length===10)return "("+d.slice(0,3)+") "+d.slice(3,6)+"-"+d.slice(6);return String(s||"").trim()}
const commas=s=>/^\d{4,}$/.test(s)?s.replace(/\B(?=(\d{3})+(?!\d))/g,","):s;
function softWarn(p,v){
  if(!has(v)||v==="?"||typeof v==="object")return "";
  const n=parseFloat(v);
  if(p==="seller.prop.year"&&(!/^\d{4}$/.test(v)||n<1800||n>nowYear()+1))return "Check the year. Use four digits, like 1998.";
  if(p==="seller.prop.zip"&&!/^\d{5}$/.test(v))return "ZIP codes have 5 digits.";
  if((p==="seller.sqft.ag_fin"||p==="seller.sqft.bg_fin")&&(n>20000||(n>0&&n<100)))return "That looks unusual. Check that it is square feet.";
  if(p==="seller.prop.beds"&&n>20)return "That looks like a lot of bedrooms. Check the number.";
  if(p==="seller.sys.roof.year"){const y=parseInt(S.seller.prop.year,10);if(y&&n<y-1)return "That year is before the house was built. Check the number."}
  if(p==="seller.sys.roof.age"){const y=parseInt(S.seller.prop.year,10);if(y&&n>nowYear()-y+1)return "The roof is older than the house. Check the number."}
  return ""
}

/* ---------- field builders ---------- */
function optsOf(o){return Array.isArray(o.opts)?o.opts:(OPTIONS[o.opts]||[])}
function fieldShell(p,label,inner,o,legend){
  const id=idOf(p);
  return '<div class="f'+(o.w?" "+o.w:"")+'" data-fw="'+esc(p)+'">'+
   (legend?'<fieldset class="grp"><legend'+(o.sr?' class="sr"':'')+'>'+esc(label)+(o.opt?'<span class="opt"> (optional)</span>':'')+'</legend>':'<label class="lb'+(o.sr?' sr':'')+'" for="'+id+'">'+esc(label)+(o.opt?'<span class="opt"> (optional)</span>':'')+'</label>')+
   (o.why?'<div class="why" id="'+id+'_h">'+esc(o.why)+'</div>':'')+inner+(legend?'</fieldset>':'')+
   '<div class="soft" id="'+id+'_w" role="status"></div></div>';
}
const REG={};let CURSTEP="";
const STATES=[["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"]];
/* number boxes that read better as a list: pick:"year", pick:"state" or pick:"0-10" */
function pickOpts(k){
  if(k==="year"){const a=[];for(let y=nowYear();y>=1850;y--)a.push({v:String(y),l:String(y)});return a}
  if(k==="state")return STATES.map(x=>({v:x[0],l:x[1]}));
  const m=/^(\d+)-(\d+)(\+?)$/.exec(k)||[0,0,0,""],a=[];for(let n=+m[1];n<=+m[2];n++)a.push({v:String(n),l:String(n)});if(m[3])a.push({v:String(+m[2]+1),l:"More than "+m[2]});return a
}
function fld(p,label,o){
  o=o||{};
  if(o.pick&&(o.t||"text")!=="sel"){
    const q=Object.assign({},o),orig=o.t||"text";q.t="sel";q.opts=pickOpts(o.pick);if(!o.dk)q.nosure=false;delete q.dk;delete q.pick;delete q.unit;delete q.kind;delete q.comma;delete q.im;delete q.ek;
    const html=fld(p,label,q);try{const k=p.replace(/\.\d+(?=\.|$)/g,".*");if(REG[k])REG[k].t=orig}catch(e){}return html
  }try{REG[p.replace(/\.\d+(?=\.|$)/g,".*")]={label:label,t:o.t||"text",opts:Array.isArray(o.opts)?"inline":o.opts||(o.t==="ynu"||o.t==="yn"?"yn":null),step:CURSTEP||(S.ui.view||"")}}catch(e){}const v=getP(S,p),id=idOf(p),rr=o.rr?' data-rr="1"':'',desc=o.why?' aria-describedby="'+id+'_h"':'';
  const t=o.t||"text";let inner="";
  if(t==="sel"){
    const opts=optsOf(o);
    inner='<select id="'+id+'" data-p="'+esc(p)+'"'+rr+desc+'><option value="">Choose</option>'+opts.map(x=>'<option value="'+esc(x.v)+'"'+(v!=null&&String(v)===String(x.v)?" selected":"")+'>'+esc(x.l||x.v)+'</option>').join("")+(o.nosure===false?"":'<option value="?"'+(v==="?"?" selected":"")+'>Not sure</option>')+'</select>';
    return fieldShell(p,label,inner,o,false);
  }
  if(t==="seg"||t==="ynu"||t==="yn"){
    let opts=t==="seg"?optsOf(o):OPTIONS.yn;if(t==="ynu"||(t==="seg"&&o.unsure))opts=opts.concat([{v:"?",l:"Not sure"}]);
    inner='<div class="seg">'+opts.map(x=>'<label class="sg"><input type="radio" name="'+id+'" data-p="'+esc(p)+'" value="'+esc(x.v)+'"'+rr+(v===x.v?" checked":"")+'><span>'+esc(x.l)+'</span></label>').join("")+'</div>';
    return fieldShell(p,label,inner,o,true);
  }
  if(t==="chips"){
    const opts=optsOf(o),cur=(v&&typeof v==="object")?v:{};
    inner='<div class="chips">'+opts.map(x=>'<label class="chip"><input type="checkbox" data-p="'+esc(p)+'" data-chip="'+esc(x.v)+'"'+rr+(cur[x.v]?" checked":"")+'><span>'+esc(x.l||x.v)+'</span></label>').join("")+'</div>';
    return fieldShell(p,label,inner,o,true);
  }
  if(t==="ta"){
    inner='<textarea id="'+id+'" data-p="'+esc(p)+'" rows="'+(o.rows||3)+'" data-free="1" placeholder="'+esc(o.ph||"")+'" maxlength="'+(o.max||600)+'"'+desc+'>'+esc(v==="?"?"":(v||""))+'</textarea>';
    return fieldShell(p,label,inner,o,false);
  }
  const dkOn=v==="?",shown=dkOn?"":(v==null?"":v);
  const im=o.im||(t==="num"?"numeric":t==="tel"?"tel":t==="email"?"email":"text");
  inner='<div class="inl"><input id="'+id+'" type="'+(t==="email"?"email":t==="tel"?"tel":"text")+'" data-p="'+esc(p)+'"'+(t==="num"?' data-num="'+(o.kind||"num")+'"':"")+(t==="tel"?' data-tel="1"':"")+(o.free?' data-free="1"':"")+' inputmode="'+im+'" value="'+esc(t==="num"&&o.comma?commas(String(shown)):shown)+'" placeholder="'+esc(o.ph||"")+'"'+(o.am?' autocomplete="'+o.am+'"':' autocomplete="off"')+(o.ek?' enterkeyhint="'+o.ek+'"':"")+(dkOn?" disabled":"")+desc+(o.max?' maxlength="'+o.max+'"':"")+'>'+(o.unit?'<span class="unit">'+esc(o.unit)+'</span>':"")+'</div>'+
    (o.dk?'<label class="dk"><input type="checkbox" data-dk="'+esc(p)+'"'+(dkOn?" checked":"")+'><span>I don\u2019t know</span></label>':"");
  return fieldShell(p,label,inner,o,false);
}
const grid=(...f)=>'<div class="g">'+f.join("")+'</div>';
const grid3=(...f)=>'<div class="g g3">'+f.join("")+'</div>';
const grid4=(...f)=>'<div class="g g4">'+f.join("")+'</div>';
function callout(t,kind){return '<div class="callout '+(kind||"")+'" role="note">'+t+'</div>'}
function block(title,body,why){return '<section class="blk"><h3>'+esc(title)+'</h3>'+(why?'<p class="why">'+esc(why)+'</p>':'')+body+'</section>'}

/* proof capture: who did it, when, permit, and what paper exists */
function proofBlock(base,lite){
  return '<div class="proof"><div class="ph">Proof of the work</div>'+(lite?grid(
    fld(base+".who","Who did the work",{ph:"Company or person",opt:1,max:80}),
    fld(base+".date","When it was finished",{ph:"Month and year, like 6/2021",opt:1,dk:1,max:30}))+
    fld(base+".proof","Papers or photos of the finished work",{t:"chips",opts:"proofTypes",opt:1}):grid(
    fld(base+".doneBy","Who did the work",{t:"sel",opts:"doneBy",opt:1}),
    fld(base+".who","Name of the person or company",{ph:"Company or person",opt:1,max:80}),
    fld(base+".date","When it was finished",{ph:"Month and year, like 6/2021",opt:1,dk:1,max:30}),
    fld(base+".permit","Did you get a permit?",{t:"sel",opts:"permit",opt:1,rr:1}))+
    (getP(S,base+".permit")==="y"?grid(fld(base+".permitNo","Permit number",{ph:"Number from the permit",opt:1,max:40,why:"The city can look this up, and so can the appraiser."})):"")+
    fld(base+".proof","Papers or photos of the finished work",{t:"chips",opts:"proofTypes",opt:1})+
    fld(base+".where","Where is it?",{ph:"Email, folder, contractor, city office",opt:1,max:80}))+'</div>';
}
function rowCard(title,idx,path,inner){
  return '<div class="rcard" data-card="'+esc(path)+'.'+idx+'"><div class="rhd"><strong>'+esc(title)+'</strong><button type="button" class="lnk rm" data-rm="'+esc(path)+':'+idx+'">Remove</button></div>'+inner+'</div>';
}

/* ---------- events ---------- */
function setVal(p,v){setP(S,p,v);save()}
function onInput(e){
  const el=e.target,d=el.dataset;if(!d||!d.p||d.chip!==undefined)return;
  if(el.tagName==="TEXTAREA"||(el.tagName==="INPUT"&&(el.type==="text"||el.type==="email"||el.type==="tel"))){
    setVal(d.p,el.value);
    if(d.free!==undefined)nudge(el);
    liveSoft()
  }
}
function nudge(el){
  const f=el.closest(".f"),w=f&&f.querySelector(".soft");if(!w)return;
  if(OPINION_RE.test(el.value)){w.textContent="Facts only, please. Words about value or price do not belong in this packet.";w.dataset.op="1"}
  else if(w.dataset.op){w.textContent="";w.dataset.op=""}
}
function onChange(e){
  const el=e.target,d=el.dataset;if(!d)return;
  if(d.dk){setVal(d.dk,el.checked?"?":"");rerenderKeep(el);return}
  if(!d.p)return;const p=d.p;
  if(el.type==="checkbox"&&d.chip!==undefined){const cur=Object.assign({},getP(S,p)||{});if(el.checked)cur[d.chip]=true;else delete cur[d.chip];setVal(p,cur)}
  else if(el.type==="checkbox"){setVal(p,el.checked)}
  else if(el.type==="radio"){setVal(p,el.value)}
  else if(d.num!==undefined){const n=normNum(el.value,d.num);setVal(p,n);el.value=(d.num==="num"&&el.getAttribute("inputmode")==="numeric")?commas(n):n}
  else if(d.tel!==undefined){const f=fmtPhone(el.value);el.value=f;setVal(p,f)}
  else setVal(p,el.value.trim());
  if(/^seller\.prop\.(fullBaths|halfBaths|threeQBaths)$/.test(p))syncBaths();
  liveSoft();
  if(d.rr!==undefined||p==="seller.prop.type"||/^seller\.prop\.(fullBaths|halfBaths|threeQBaths)$/.test(p))rerenderKeep(el);
  else liveProgress()
}
function liveSoft(){$$("[data-fw]").forEach(w=>{const s=w.querySelector(".soft");if(!s||s.dataset.op)return;s.textContent=softWarn(w.dataset.fw,getP(S,w.dataset.fw))})}
function rerenderKeep(el){
  const y=window.scrollY,fid=el&&el.id,p=el&&(el.dataset.p||el.dataset.dk),ch=el&&el.dataset.chip;
  const v=S.ui.view,rc=v==="seller"?renderSeller:v==="buyer"?renderBuyer:v==="agent"?renderAgent:v==="fin"?renderFin:null;
  if(rc){try{rc(true)}catch(err){return}}
  window.scrollTo(0,y);
  let t=null;if(fid)t=document.getElementById(fid);
  if(!t&&p){try{t=ROOT.querySelector(ch!==undefined?'[data-p="'+p+'"][data-chip="'+ch+'"]':(el.type==="radio"?'[data-p="'+p+'"][value="'+el.value+'"]':'[data-p="'+p+'"]'))||ROOT.querySelector('[data-dk="'+p+'"]')}catch(x){}}
  if(t&&t.focus)try{t.focus({preventScroll:true})}catch(x){}
}
function onClick(e){
  const b=e.target.closest("[data-act],[data-add],[data-rm],[data-go]");if(!b||!ROOT.contains(b))return;
  const d=b.dataset;
  if(d.rm){
    if(S.ui.rmArm!==d.rm){S.ui.rmArm=d.rm;b.textContent="Tap again to remove";b.classList.add("arm");setTimeout(()=>{if(S.ui.rmArm===d.rm){S.ui.rmArm=null;b.textContent="Remove";b.classList.remove("arm")}},3500);return}
    S.ui.rmArm=null;const i=d.rm.lastIndexOf(":"),path=d.rm.slice(0,i),idx=+d.rm.slice(i+1);const arr=getP(S,path);if(Array.isArray(arr)){arr.splice(idx,1);save();rerenderKeep(null)}return}
  if(d.add){const path=d.add,arr=getP(S,path);if(Array.isArray(arr)){arr.push(newItemFor(path));save();rerenderKeep(null);const cards=$$('[data-card^="'+path+'."]'),last=cards[cards.length-1];if(last){const f=last.querySelector("input:not([type=checkbox]):not([type=radio]),select,textarea");if(f)f.focus()}}return}
  if(d.go){show(d.go);return}
  if(d.act&&ACTIONS[d.act])ACTIONS[d.act](b,d)
}
const ACTIONS={};
function newItemFor(path){
  if(path==="seller.kitchens")return{id:uid(),name:S.seller.kitchens.length?"Kitchen "+(S.seller.kitchens.length+1):"Main kitchen",upd:{}};
  if(path==="seller.baths")return{id:uid(),name:"Bathroom "+(S.seller.baths.length+1),type:"full",upd:{}};
  if(path==="seller.issues")return{id:uid(),sec:"Unit Interior",proof:{}};
  if(path==="seller.work")return{id:uid(),kind:"replaced",proof:{}};
  if(path==="seller.rental.rows")return{id:uid(),unit:"Unit "+(S.seller.rental.rows.length+1)};
  if(path==="seller.lowAreas")return{id:uid(),h:S.seller.ceil.low&&S.seller.ceil.low!=="?"?S.seller.ceil.low:""};
  return{id:uid()}
}
function lowCalc(){const rows=S.seller.lowAreas||[];let ns=0,un=0;rows.forEach(r=>{const a=(+r.len||0)*(+r.wid||0);if(r.h==="u5")un+=a;else ns+=a});return{ns:Math.round(ns),un:Math.round(un),n:rows.length}}
function lowAreasHtml(){
  const sv=S.seller;if(["65","6","5","u5"].indexOf(sv.ceil.low)<0)return"";
  const rows=sv.lowAreas,c=lowCalc();
  const cards=rows.map((r,i)=>{const b="seller.lowAreas."+i,a=Math.round((+r.len||0)*(+r.wid||0));
    return rowCard(r.where||("Low-ceiling area "+(i+1)),i,"seller.lowAreas",grid(fld(b+".where","Where is it",{opt:1,max:40,ph:"Bedroom under the stairs"}),fld(b+".h","Ceiling height there",{t:"sel",opts:"lowH",opt:1,rr:1}))+grid(fld(b+".len","Length",{t:"num",unit:"ft",opt:1,rr:1}),fld(b+".wid","Width",{t:"num",unit:"ft",opt:1,rr:1}))+'<p class="why"><strong>'+(a?a.toLocaleString()+" sq ft":"Enter the length and width to see the square feet")+'</strong></p>')}).join("");
  return callout("Finished space needs a 7 ft ceiling to count as regular living area. Space from 5 ft to under 7 ft is reported on its own line as nonstandard, and space under 5 ft is not counted. Measure each low area, and add one row for each.")+cards+
   '<button type="button" class="btn sec add" data-add="seller.lowAreas">'+(rows.length?"Add another low-ceiling area":"Add a low-ceiling area")+'</button>'+
   (c.n?'<p class="why" id="lowTot"><strong>Low-ceiling space, 5 ft to under 7 ft: '+c.ns.toLocaleString()+' sq ft</strong>'+(c.un?'<br>Under 5 ft, not counted: '+c.un.toLocaleString()+' sq ft':'')+'<br>The packet reports this total as finished below grade, nonstandard.</p>':'')
}
function busy(b,on){if(!b)return;b.classList.toggle("busy",!!on);b.disabled=!!on}

/* ================= 3. SELLER AND HOMEOWNER FLOW ================= */
const STEPS=[
 {id:"home",t:"Your home",s:"Your home",q:1,rg:["living"],why:"Start with the basics. This takes about two minutes."},
 {id:"area",t:"Square footage",s:"Square feet",q:1,rg:["bsmtL"],why:"Give your best estimate of the finished space on each level."},
 {id:"kb",t:"Kitchens and bathrooms",s:"Kitchen, baths",q:1,rg:["kitchen","bath"],why:"The appraiser records how much of each kitchen and bathroom has been updated, and when."},
 {id:"areas",t:"Roof, garage, bedrooms and floors",s:"Roof, garage",q:1,rg:["garage"],why:"The report records how old the roof is, the garage and its size, bedrooms on each level, and the floors. Skip anything you do not know."},
 {id:"issues",t:"Problems you know about",s:"Problems",q:1,rg:["roof"],why:"Tell us what you know. A problem you already fixed, with proof, helps you."},
 {id:"work",t:"Updates and repairs",s:"Updates",q:1,rg:["bsmtR"],why:"Work with a date and a receipt or permit is easier for an appraiser to count."},
 {id:"site",t:"Lot and utilities",s:"Lot",det:1,rg:["yard"],why:"A few facts about the lot, the water and sewer, and the road."},
 {id:"sys",t:"Windows, heating and systems",s:"Systems",det:1,rg:["chimney"],why:"Ages and dates for the big parts of the house give the appraiser something to check against."},
 {id:"extras",t:"Garage, extras and energy",s:"Garage",det:1,rg:[],why:"Guest units, other buildings, parking, a pool and solar panels each have their own place in the report."},
 {id:"docs",t:"Papers",s:"Papers",det:1,rg:["papers"],why:"A short list of what you have on hand saves the appraiser a phone call."},
 {id:"review",t:"Your results",s:"Results",why:""}
];
const QUICK=STEPS.filter(s=>s.q),DETAIL=STEPS.filter(s=>s.det);
const isFull=()=>S.seller.path==="full";
const stepsFor=()=>STEPS.filter(s=>s.q||s.id==="review"||(s.det&&isFull()));
const stepById=id=>STEPS.find(s=>s.id===id)||STEPS[0];
const ans=p=>has(getP(S,p));
function stepLabel(st){
  if(st.q)return "Step "+(QUICK.indexOf(st)+1)+" of "+QUICK.length;
  if(st.det)return "More detail, "+(DETAIL.indexOf(st)+1)+" of "+DETAIL.length;
  return "Results"
}
/* progress per step: [answered, total] */
function prog(id){
  const sv=S.seller;
  const c=(...ps)=>[ps.filter(p=>ans(p)).length,ps.length];
  switch(id){
   case "home":return c("seller.prop.addr","seller.prop.type","seller.prop.year","seller.prop.beds","seller.prop.fullBaths","seller.prop.occupancy");
   case "area":return c("seller.sqft.ag_fin","seller.sqft.bg_fin","seller.sqft.walkout","seller.sqft.source");
   case "kb":{const ks=sv.kitchens,bs=sv.baths;const t=ks.length+bs.length;if(!t)return[0,1];return[ks.filter(k=>has(k.status)).length+bs.filter(b=>has(b.status)).length,t]}
   case "issues":return c("seller.hasProblems");
   case "site":return c("seller.site.water","seller.site.sewer","seller.site.road","seller.site.flood","seller.site.broadband");
   case "areas":return c("seller.sys.roof.band","seller.parking.types","seller.beds.main","seller.flooringStatus");
   case "sys":return c("seller.sys.hvac.heat","seller.sys.wh.year","seller.sys.elec.amps");
   case "work":return isFull()?c("seller.hasWork","seller.hasInsp"):c("seller.hasWork");
   case "extras":return c("seller.hasOutb");
   case "docs":{const n=DOCS.filter(d=>ans("seller.docs."+d.v+".have")).length;return[Math.min(n,5),5]}
  }
  return[0,1];
}
function stepFrac(id){const d=S.seller.done[id];if(d==="skip"||d===true)return 1;const [a,t]=prog(id);return t?Math.min(1,a/t):0}
function percent(){const st=QUICK;return Math.round(100*st.reduce((a,s)=>a+stepFrac(s.id),0)/st.length)}
const stepDone=id=>stepFrac(id)>=0.99;

/* ---------- the plan: a hand-drawn cutaway of the house. Each room is a button and a progress mark ---------- */
const PLAN_SVG='<svg class="plansvg" viewBox="0 0 400 200" aria-hidden="true" focusable="false"><defs>'+
 '<filter id="aptWob" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5"/></filter>'+
 '<pattern id="aptHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v7" class="hatch"/></pattern></defs>'+
 '<rect x="0" y="134" width="400" height="66" fill="url(#aptHatch)" class="earth"/>'+
 '<g filter="url(#aptWob)">'+
 '<path class="ln ground" d="M0 134H400"/>'+
 '<g class="rg" data-rg="yard"><path class="fp" d="M25 56c-14 0-23 12-20 25 3 12 15 18 25 16 12-3 19-13 16-25-3-10-9-16-21-16z"/><path class="ln" d="M25 56c-14 0-23 12-20 25 3 12 15 18 25 16 12-3 19-13 16-25-3-10-9-16-21-16zM25 97v37M25 114l-9-9M25 109l8-8"/></g>'+
 '<g class="rg" data-rg="roof"><path class="fp" d="M38 70L170 8L302 70z"/><path class="ln" d="M38 70L170 8L302 70zM60 70L170 18L280 70M170 8v10"/></g>'+
 '<g class="rg" data-rg="chimney"><path class="fp" d="M238 18h16v32h-16z"/><path class="ln" d="M238 20v30M254 18v32M234 18h24"/></g>'+
 '<g class="rg" data-rg="bath"><path class="fp" d="M50 70h55v64H50z"/><path class="ln" d="M50 70h55v64H50zM58 124h38v6H58zM58 124v-10M66 82h20v14H66z"/></g>'+
 '<g class="rg" data-rg="kitchen"><path class="fp" d="M105 70h95v64h-95z"/><path class="ln" d="M105 70h95v64h-95zM112 112h82M112 112v22M194 112v22M112 80h28v14h-28zM150 80h28v14h-28zM160 100h18"/></g>'+
 '<g class="rg" data-rg="living"><path class="fp" d="M200 70h90v64h-90z"/><path class="ln" d="M200 70h90v64h-90zM258 98h18v36h-18zM272 117h1M210 122h32v12M210 114h32v8M214 82h30v18h-30zM229 82v18"/></g>'+
 '<g class="rg" data-rg="bsmtL"><path class="fp" d="M50 134h120v56H50z"/><path class="ln" d="M50 134v56h120v-56M60 142h26v8H60zM60 176h100M60 168h100"/></g>'+
 '<g class="rg" data-rg="bsmtR"><path class="fp" d="M170 134h120v56H170z"/><path class="ln" d="M170 134v56h120v-56M184 156h26v34h-26zM232 160h18v30h-18zM232 160c0-5 18-5 18 0M210 168h22M241 134v26"/></g>'+
 '<g class="rg" data-rg="garage"><path class="fp" d="M290 96h82v38h-82z"/><path class="ln" d="M286 96h90M290 96v38M372 96v38M300 108h62v26h-62zM300 116h62M300 124h62"/></g>'+
 '<g class="rg" data-rg="papers"><path class="fp" d="M300 148h26l6 6h38v34h-70z"/><path class="ln" d="M300 148h26l6 6h38v34h-70zM312 168h46M312 177h30"/></g>'+
 '</g></svg>';
const SELLER_ROOMS=[["home",[200,70,90,64]],["area",[50,134,120,56]],["kb",[50,70,150,64]],["areas",[290,96,84,38]],["issues",[60,14,220,56]],["work",[170,134,120,56]],["site",[0,62,50,72]],["sys",[236,0,44,44]],["extras",[290,52,84,40]],["docs",[296,140,78,50]]];
const BUYER_ROOMS=[["out",[60,14,220,56],["roof","yard","garage"]],["in",[200,70,90,64],["living"]],["kit",[105,70,95,64],["kitchen"]],["bath",[50,70,55,64],["bath"]],["low",[50,134,120,56],["bsmtL"]],["sys",[170,134,120,56],["bsmtR"]]];
const pct4=n=>(Math.round(n*1000)/10)+"%";
function roomState(kind,id){
  if(kind==="seller"){const st=stepById(id);if(!stepsFor().includes(st))return"opt";if(S.seller.step===id)return"cur";const f=stepFrac(id);return S.seller.done[id]==="skip"?"skip":f>=.99?"done":f>0?"doing":"todo"}
  const h=curHome();if(!h)return"todo";const sec=BUY_SECTIONS.find(s=>s.id===id),n=sec.items.filter(it=>(h.items[it[0]]||{}).v).length,t=sec.items.length;
  if(S.ui.bRoom===id)return"cur";return n>=t?"done":n>0?"doing":"todo"
}
function planHTML(kind){
  const buyer=kind==="buyer";let h='<div class="plan nav" data-plan="'+kind+'"><ol class="steplist">';
  const stT={done:"Done",doing:"Started",todo:"",cur:"Current",skip:"Skipped",opt:"Optional"};
  let ids=buyer?BUYER_ROOMS.map(r=>r[0]):SELLER_ROOMS.map(r=>r[0]);
  if(!buyer){const q=ids.filter(i=>stepById(i).q).sort((x,y)=>QUICK.indexOf(stepById(x))-QUICK.indexOf(stepById(y)));ids=q.concat(ids.filter(i=>!stepById(i).q))}
  let optHead=false;
  ids.forEach((id,i)=>{
    const st=roomState(kind,id),quick=buyer||stepById(id).q,title=buyer?BUY_SECTIONS.find(s=>s.id===id).t:stepById(id).t;
    if(!buyer&&!quick&&!optHead){optHead=true;h+='<li class="optlab" aria-hidden="true">Optional detail</li>'}
    const num=buyer?(i+1):(quick?(QUICK.indexOf(stepById(id))+1):"+");
    h+='<li><button type="button" class="pr '+st+'" data-room="'+id+'" data-act="'+(buyer?"bRoom":"step")+'" data-'+(buyer?"room2":"step")+'="'+id+'" aria-label="'+esc(title)+(stT[st]?", "+stT[st].toLowerCase():"")+'"'+(st==="cur"?' aria-current="step"':"")+'><span class="pn" aria-hidden="true">'+(st==="done"?"&#10003;":num)+'</span><span class="pl">'+esc(title)+'</span><span class="ps">'+stT[st]+'</span></button></li>'
  });
  return h+'</ol></div>'
}
function planGroups(){
  const out={};
  STEPS.forEach(s=>{if(s.rg)s.rg.forEach(g=>out[g]={kind:"seller",id:s.id})});
  return out
}
/* paint state on the step list */
function paintPlan(){
  const buyer=S.ui.view==="buyer",kind=buyer?"buyer":"seller",stT={done:"Done",doing:"Started",todo:"",cur:"Current",skip:"Skipped",opt:"Optional"};
  $$("#v-"+S.ui.view+" .plan .pr").forEach(b=>{const id=b.dataset.room,st=roomState(kind,id);b.className="pr "+st;
    const n=b.querySelector(".pn");if(n){const idx=buyer?BUYER_ROOMS.findIndex(r=>r[0]===id)+1:(stepById(id).q?QUICK.indexOf(stepById(id))+1:"+");n.innerHTML=st==="done"?"&#10003;":idx}
    const ps=b.querySelector(".ps");if(ps)ps.textContent=stT[st];
    const title=buyer?BUY_SECTIONS.find(s=>s.id===id).t:stepById(id).t;
    b.setAttribute("aria-label",title+(stT[st]?", "+stT[st].toLowerCase():""));if(st==="cur")b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")})
}
const doneCount=()=>QUICK.filter(s=>stepFrac(s.id)>=.99).length;

/* ---------- baths: keep the list in step with the counts ---------- */
const bathTouched=b=>has(b.status)||has(b.when)||has(b.cond)||has(b.note)||Object.keys(b.upd||{}).length||(b.proof&&Object.keys(b.proof).length);
function syncBaths(){
  const P=S.seller.prop,want={full:parseInt(P.fullBaths,10)||0,threeq:parseInt(P.threeQBaths,10)||0,half:parseInt(P.halfBaths,10)||0};
  if(want.full+want.threeq+want.half===0)return;
  const bs=S.seller.baths;
  ["full","threeq","half"].forEach(ty=>{
    let mine=bs.filter(b=>b.type===ty);
    while(mine.length<want[ty]){const n=bs.length+1;bs.push({id:uid(),auto:true,type:ty,upd:{},name:ty==="half"?"Half bath":ty==="threeq"?"Three-quarter bath":(n===1?"Primary bathroom":"Bathroom "+n)});mine=bs.filter(b=>b.type===ty)}
    while(mine.length>want[ty]){const i=mine.slice().reverse().find(b=>b.auto&&!bathTouched(b));if(!i)break;bs.splice(bs.indexOf(i),1);mine=bs.filter(b=>b.type===ty)}
  });
  save()
}
function ensureKitchen(){if(!S.seller.kitchens.length)S.seller.kitchens.push({id:uid(),name:"Main kitchen",upd:{}})}
function syncKitchens(){
  const ks=S.seller.kitchens,want=parseInt(S.seller.prop.kitchens,10)||0;if(!want)return;
  while(ks.length<want)ks.push({id:uid(),auto:true,name:ks.length?"Kitchen "+(ks.length+1):"Main kitchen",upd:{}});
  while(ks.length>want){const i=ks.slice().reverse().find(k=>k.auto&&!has(k.status)&&!Object.keys(k.upd||{}).length);if(!i)break;ks.splice(ks.indexOf(i),1)}
  save()
}

/* ---------- shell ---------- */
function segBar(){return '<div class="segs" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent()+'" aria-label="Progress">'+QUICK.map(s=>{const f=stepFrac(s.id);return '<i class="'+(f>=.99?"full":f>0?"part":"")+(S.seller.step===s.id?" here":"")+'"></i>'}).join("")+'</div>'}
function nextOf(){const steps=stepsFor(),i=steps.findIndex(s=>s.id===S.seller.step);return steps[i+1]||null}
function nextLabel(){const n=nextOf();if(!n)return "";const cur=stepById(S.seller.step);if(n.id==="review")return cur.det?"Back to my results":"See my results";return "Save and continue"}
function renderSeller(keep){
  const sv=S.seller;if(!stepsFor().find(s=>s.id===sv.step))sv.step=stepsFor()[0].id;
  const steps=stepsFor(),i=steps.findIndex(s=>s.id===sv.step),st=steps[i];
  syncBaths();ensureKitchen();syncKitchens();
  const pc=percent();
  CURSTEP="seller:"+st.id;const body=STEP_FN[st.id]();
  const last=st.id==="review";
  const plan='<aside class="wz-plan" aria-label="Your home plan"><div class="plan-hd"><span class="ptitle">Your progress</span><span class="pc"><b id="pct">'+pc+'%</b></span></div><div class="pbar"><i id="pbari" style="width:'+pc+'%"></i></div>'+planHTML("seller")+'</aside>';
  const head=last?'':'<div class="stephd"><p class="lab" id="stxt">'+esc(stepLabel(st))+'</p>'+(st.q?segBar():'')+'<h2 id="stepH" tabindex="-1">'+esc(st.t)+'</h2><p class="why lead">'+esc(st.why)+'</p>'+(st.id==="area"?'':'<p class="leave">Skip anything you don’t know. Nothing here is required.</p>')+'</div>';
  const bar=last?'<div class="bar-act"><button type="button" class="btn sec" data-act="back">Back</button><span id="saveNote" class="sv">Saved on this device</span></div>':
   '<div class="bar-act"><button type="button" class="btn sec" data-act="back"'+(i===0?" disabled":"")+'>Back</button><button type="button" class="btn pri" data-act="next">'+nextLabel()+'</button></div><div class="skiprow"><button type="button" class="lnk" data-act="skip">Skip this step</button><span class="sv" id="saveNote">Saved on this device</span></div>';
  $("#v-seller").innerHTML='<div class="wiz'+(last?" is-results":"")+'">'+plan+'<div class="wz-main"><div class="stepbody">'+head+body+'</div>'+bar+'</div></div>';
  if(!keep){const h=$("#stepH")||$("#resH");if(h)h.focus({preventScroll:true});window.scrollTo(0,rootTop())}
  hookDynamic()
}
const rootTop=()=>{const r=ROOT.getBoundingClientRect();return Math.max(0,window.scrollY+r.top-4)};
function liveProgress(){
  if(S.ui.view==="buyer"){buyerLive();return}
  const pc=percent();
  const p=$("#pct");if(!p)return;p.textContent=pc+"%";const pb=$("#pbari");if(pb)pb.style.width=pc+"%";
  const sg=$(".segs");if(sg){sg.setAttribute("aria-valuenow",pc);Array.from(sg.children).forEach((e,j)=>{const f=stepFrac(QUICK[j].id);e.className=(f>=.99?"full":f>0?"part":"")+(S.seller.step===QUICK[j].id?" here":"")})}
  paintPlan();
  const t=$("#tiles");if(t)t.innerHTML=tilesHtml();
}
function hookDynamic(){liveSoft();paintPlan()}
function goStep(id,keep){S.seller.step=id;save();renderSeller(keep)}
ACTIONS.step=(b,d)=>goStep(d.step);
ACTIONS.path=(b,d)=>{S.seller.path=d.path;save();renderSeller(true);announce(d.path==="full"?"More detail added.":"Quick path.")};
ACTIONS.addDetail=()=>{S.seller.path="full";save();goStep("site");announce("More detail added.")};
ACTIONS.next=()=>{const sv=S.seller,n=nextOf();if(stepFrac(sv.step)<.99&&sv.done[sv.step]!=="skip")sv.done[sv.step]=true;if(n)goStep(n.id)};
ACTIONS.skip=()=>{const sv=S.seller,n=nextOf();sv.done[sv.step]="skip";if(n)goStep(n.id)};
ACTIONS.back=()=>{const sv=S.seller,steps=stepsFor(),i=steps.findIndex(s=>s.id===sv.step);if(i>0)goStep(steps[i-1].id)};
const moreNote=()=>"";

/* ---------- step bodies ---------- */
const STEP_FN={
 home(){
  const P=S.seller.prop,full=isFull();
  let h=block("Address",
    fld("seller.prop.addr","Street address",{am:"street-address",ek:"next",max:100})+
    grid3(fld("seller.prop.city","City",{am:"address-level2",max:60}),fld("seller.prop.state","State",{am:"address-level1",pick:"state",nosure:false}),fld("seller.prop.zip","ZIP code",{t:"num",kind:"zip",am:"postal-code",im:"numeric"})))+
   block("About the home",
    fld("seller.prop.type","Type of home",{t:"seg",opts:"propType",rr:1,unsure:1}).replace('class="seg"','class="seg wrap"')+
    grid4(fld("seller.prop.year","Year built",{t:"num",pick:"year",dk:1}),
         fld("seller.prop.beds","Bedrooms",{t:"num",pick:"0-12",dk:1}),
         fld("seller.prop.fullBaths","Full baths",{t:"num",pick:"0-10",why:"Tub or shower, sink and toilet."}),
         fld("seller.prop.halfBaths","Half baths",{t:"num",pick:"0-10",why:"Sink and toilet only."}))+
    fld("seller.prop.occupancy","Who lives in the home now",{t:"seg",opts:"occupancy"})+
    fld("seller.prop.reason","What you plan to do with the home",{t:"seg",opts:"reason",opt:1}));
  if(full){
    h+=block("More about the home",
      grid(fld("seller.prop.threeQBaths","Three-quarter baths",{t:"num",pick:"0-10",opt:1,why:"A three-quarter bath has a shower, a sink and a toilet, and no tub."}),
           fld("seller.prop.levels","Number of levels",{t:"sel",opts:"levels",opt:1}),fld("seller.prop.lot","Lot size",{ph:"Acres or square feet",opt:1,dk:1,max:30}))+
      ((+P.year>=nowYear()-1)?fld("seller.prop.newBuild","Was the home built within the last year and never lived in?",{t:"ynu",why:"A brand-new home counts as fully updated."}):"")+
      fld("seller.prop.hoaAny","Is there an HOA?",{t:"ynu",rr:1})+
      (P.hoaAny==="y"?grid(fld("seller.prop.hoaName","HOA name",{opt:1,max:80}),fld("seller.prop.hoaDues","Dues per month",{t:"num",opt:1,unit:"$",dk:1}),fld("seller.prop.special","Any special assessments?",{t:"ynu",opt:1})):"")+
      fld("seller.prop.converted","Did anyone turn a garage, porch or other space into living space?",{t:"ynu",rr:1})+
      (P.converted==="y"?fld("seller.prop.convertedNote","Which space?",{opt:1,max:80,ph:"Garage turned into a bedroom"}):""));
  }
  h+=block("Rental space",
    fld("seller.rental.any","Is any part of the home rented, or set up so it could be?",{t:"ynu",rr:1,why:"Rented space is listed separately in the report."})+
    (S.seller.rental.any==="y"?rentalRows():""));
  return h
 },
 area(){
  const full=isFull();
  return callout("The report counts finished space above ground and in the basement as two separate numbers. Rooms with ceilings lower than 7 feet usually get their own line. A good estimate is fine, and you can note where the number came from.")+
   '<div class="tiles" id="tiles">'+tilesHtml()+'</div>'+
   block("Kitchens",fld("seller.prop.kitchens","How many kitchens does the home have?",{t:"num",pick:"1-4+",nosure:false,why:"Count every full kitchen, including one in a basement or guest unit."}))+
   block("Finished space",grid(
     fld("seller.sqft.ag_fin","Finished space above ground",{t:"num",comma:1,unit:"sq ft",dk:1,why:"Add up the finished rooms on the main level and any upper levels."}),
     fld("seller.sqft.bg_fin","Finished space in the basement",{t:"num",comma:1,unit:"sq ft",dk:1,why:"Include finished rooms that are partly or fully below ground, even with a walkout."})))+
   (full?block("Unfinished space, and space that does not count as living area",grid(
     fld("seller.sqft.ag_unf","Unfinished space above ground",{t:"num",comma:1,unit:"sq ft",opt:1}),
     fld("seller.sqft.bg_unf","Unfinished space in the basement",{t:"num",comma:1,unit:"sq ft",opt:1}),
     fld("seller.sqft.ns_ag","Finished above ground, but not regular living area",{t:"num",comma:1,unit:"sq ft",opt:1,why:"A finished attic with a low ceiling is an example."}),
     fld("seller.sqft.ns_bg","Finished in the basement, but not regular living area",{t:"num",comma:1,unit:"sq ft",opt:1}))+
     fld("seller.sqft.nsReasons","Why that space does not count",{t:"chips",opts:"nsReasons",opt:1})+
     fld("seller.sqft.nsNote","Anything else about that space",{t:"ta",opt:1,rows:2,ph:"A fact, like: loft reached by a ladder"})):"")+
   block("Where did these numbers come from?",
     fld("seller.sqft.source","Source of the square footage",{t:"sel",opts:"areaSource"}))+
   block("Basement and ceilings",
     fld("seller.sqft.walkout","Are any finished rooms below ground, including a walkout level?",{t:"ynu"})+
     ((S.seller.sqft.walkout==="y"||+S.seller.sqft.bg_fin>0)?fld("seller.ceil.low","Lowest ceiling point in the finished basement",{t:"sel",opts:"lowCeil",opt:1,rr:1,why:"Finished rooms with 7 ft ceilings count as regular living area. Lower space is reported separately."})+lowAreasHtml():"")+
     (full?grid(fld("seller.ceil.main","Ceiling height, main level",{opt:1,ph:"8 ft",dk:1,max:20}),fld("seller.ceil.upper","Ceiling height, upper level",{opt:1,ph:"8 ft",dk:1,max:20}),fld("seller.ceil.lower","Ceiling height, lower level",{opt:1,ph:"7 ft 2 in",dk:1,max:20}),fld("seller.sqft.bgBeds","Bedrooms below ground",{t:"num",opt:1}))+
      fld("seller.sqft.egress","Do those bedrooms have a window big enough to climb out of?",{t:"seg",opts:"yn",unsure:1,opt:1,why:"A bedroom below ground needs a way out in an emergency."}):"")+
     fld("seller.sqft.permits","Did you get permits for finished space or additions?",{t:"ynu",why:"A permit shows the city approved the work. The appraiser may ask for the number."})+
     (full&&S.seller.sqft.permits==="y"?fld("seller.sqft.permitNo","Permit number",{opt:1,max:40}):""))
 },
 kb(){
  const sv=S.seller;
  let k=sv.kitchens.map((x,i)=>rowCard(x.name||"Kitchen",i,"seller.kitchens",roomFields("seller.kitchens."+i,x,"kitchenWork"))).join("");
  let b=sv.baths.map((x,i)=>rowCard(x.name||"Bathroom",i,"seller.baths",roomFields("seller.baths."+i,x,"bathWork",true))).join("");
  const P=sv.prop,cnt=(P.fullBaths||0)+" full, "+(P.threeQBaths||0)+" three-quarter, "+(P.halfBaths||0)+" half";
  return callout("Pick the most recent major work. If you replaced the counters in 2019 and painted the cabinets in 2023, choose 2023.")+
   block("Kitchens",k+'<button type="button" class="btn sec add" data-add="seller.kitchens">Add a kitchen</button>')+
   block("Bathrooms",(sv.baths.length?'<p class="why">From your answers: '+esc(cnt)+'. This list changes when you change those counts.</p>':'<p class="why">Add each bathroom, or enter your bath counts on the Your home step.</p>')+b+'<button type="button" class="btn sec add" data-add="seller.baths">Add a bathroom</button>')
 },
 issues(){
  const sv=S.seller,y=sv.hasProblems;
  let h=fld("seller.hasProblems","Do you know of any problems with the home?",{t:"ynu",rr:1});
  if(y==="n")h+=callout("Your packet will say you know of no problems. You can change this any time.","ok");
  if(y==="y"||y==="?"){
    const grp=(title,items)=>block(title,items.map(it=>quickTile(it)).join(""));
    h+=grp("Safety and health",OPTIONS.problems.filter(x=>x.health))+grp("Everything else",OPTIONS.problems.filter(x=>!x.health));
    h+=block("Something not on the list",sv.issues.map((x,i)=>rowCard(x.feature||"Another problem",i,"seller.issues",issueFields("seller.issues."+i,x))).join("")+'<button type="button" class="btn sec add" data-add="seller.issues">Add a problem</button>');
  }
  return h
 },
 site(){
  return callout("Describe the property and its location, not the people. Stick to facts and leave out opinions about the neighborhood.")+
   block("Utilities and access",grid(
     fld("seller.site.water","Water",{t:"sel",opts:"water"}),fld("seller.site.sewer","Sewer",{t:"sel",opts:"sewer"}),
     fld("seller.site.road","Road or driveway",{t:"sel",opts:"road"}),fld("seller.site.broadband","Internet",{t:"sel",opts:"broadband"})))+
   block("The lot",
     fld("seller.site.flood","Is the home in a flood zone?",{t:"ynu",why:"Your county or an online flood map can tell you."})+
     fld("seller.site.nearby","What is next to or near the property?",{t:"chips",opts:"nearby",opt:1,why:"Pick only what is there."})+
     fld("seller.site.views","Views from the home",{t:"chips",opts:"views",opt:1}))+
   '<p class="fh">Equal Housing Opportunity. If you believe an appraisal reflects bias, tell your lender.</p>'
 },
 areas(){
  const sv=S.seller,sy="seller.sys.",P=sv.prop,t=(sv.parking&&sv.parking.types)||{},gar=!!(t.att||t.built||t.det),g=sv.garage||{},bd=sv.beds||{};
  const sum=(+bd.main||0)+(+bd.upper||0)+(+bd.below||0),tot=+P.beds||0,mism=(has(bd.main)||has(bd.upper)||has(bd.below))&&tot&&sum!==tot;
  return block("Roof",grid(fld(sy+"roof.mat","Material",{t:"sel",opts:"roofMat"}),fld(sy+"roof.band","About how old is the roof?",{t:"sel",opts:"roofAge",rr:1,why:"The report asks when the roof was last replaced, in four ranges."}),fld(sy+"roof.year","Year it was last replaced",{t:"num",pick:"year",dk:1,opt:1,why:"A year, or your best guess, helps."}),fld(sy+"roof.cond","Condition today",{t:"sel",opts:"condition"}),fld(sy+"roof.leak","Any leaks?",{t:"ynu"})))+
   block("Garage and parking",fld("seller.parking.types","What does the home have?",{t:"chips",opts:"parking",opt:1,rr:1})+
    (gar?grid(fld("seller.garage.spaces","How many garage spaces are there?",{t:"num",pick:"1-8+",dk:1,why:"A two-car garage has 2 spaces."}),fld("seller.garage.sqft","Garage size",{t:"num",unit:"sq ft",dk:1,comma:1,opt:1}),fld("seller.garage.cond","Garage condition today",{t:"sel",opts:"condition"}))+
     fld("seller.garage.dmg","Any damage or problems with the garage, such as the door, floor, roof or walls?",{t:"ynu",rr:1})+(g.dmg==="y"?fld("seller.garage.dmgNote","What is it?",{max:100,ph:"Cracked floor slab near the door"}):"")+
     fld("seller.garage.conv","Was any part of the garage turned into living space?",{t:"ynu",rr:1})+(g.conv==="y"?grid(fld("seller.garage.convYear","Year it was converted",{t:"num",pick:"year",dk:1,opt:1}),fld("seller.garage.convPermit","Permit",{t:"sel",opts:"permit",opt:1})):""):"")+
    grid(fld("seller.parking.drive","How many driveway spaces are there?",{t:"num",pick:"0-8+",dk:1,opt:1,why:"Count cars that fit on the driveway outside the garage, same way as garage spaces."}),fld("seller.parking.surface","Driveway surface",{t:"sel",opts:"driveSurface",opt:1}))+
    fld("seller.parking.detail","Anything else about parking",{opt:1,max:80,ph:"RV pad on the side"}))+
   block("Bedrooms on each level",'<p class="why">'+(tot?"You gave "+esc(String(tot))+" bedrooms on the Your home step. ":"")+"The report lists bedrooms level by level. Count only rooms used as bedrooms.</p>"+grid(fld("seller.beds.main","Main level",{t:"num",pick:"0-10",dk:1}),fld("seller.beds.upper","Upper levels",{t:"num",pick:"0-10",dk:1}),fld("seller.beds.below","Below ground",{t:"num",pick:"0-10",dk:1}))+(mism?callout("These add up to "+sum+", and the Your home step says "+tot+". Fix either number."):""))+
   block("Floors, walls and ceilings",
    fld("seller.flooringStatus","How much of the flooring has been replaced overall?",{t:"sel",opts:"updateOverall",opt:1})+
    fld("seller.floorTypes","Floor types in the home",{t:"chips",opts:"floors",opt:1,rr:1})+
    OPTIONS.floors.filter(f=>(sv.floorTypes||{})[f.v]).map(f=>'<div class="sub"><strong>'+esc(f.l)+'</strong>'+grid(fld("seller.floors."+f.v+".where","Where in the home",{opt:1,max:60,ph:"All bedrooms and hallways"}),fld("seller.floors."+f.v+".cond","Condition today",{t:"sel",opts:"condFin"}),fld("seller.floors."+f.v+".year","Year installed",{t:"num",pick:"year",dk:1,opt:1}))+'</div>').join("")+
    grid(fld(sy+"wc.cond","Walls and ceilings, condition today",{t:"sel",opts:"condFin"}),fld(sy+"wc.when","Last painted or repaired",{t:"sel",opts:"timeFrame",opt:1})))
 },
 sys(){
  const sy="seller.sys.";
  const cd=(p)=>fld(p,"Condition today",{t:"sel",opts:"condition"});
  return block("Outside walls, windows and foundation",grid(fld(sy+"walls.mat","Wall material",{t:"sel",opts:"wallMat"}),cd(sy+"walls.cond"),fld(sy+"win.type","Window type",{t:"sel",opts:"winType"}),cd(sy+"win.cond"),fld(sy+"win.year","Year the windows were replaced",{t:"num",pick:"year",dk:1,opt:1}),fld(sy+"found.type","Foundation",{t:"sel",opts:"foundType"}),cd(sy+"found.cond"),fld(sy+"found.issue","Any cracks or water coming in that you know about?",{t:"ynu"})))+
   block("Heating, cooling and water",grid(fld(sy+"hvac.heat","Heating",{t:"sel",opts:"heat"}),fld(sy+"hvac.cool","Cooling",{t:"sel",opts:"cool"}),fld(sy+"hvac.year","Year installed",{t:"num",pick:"year",dk:1,opt:1}),fld(sy+"wh.type","Water heater",{t:"sel",opts:"whType"}),fld(sy+"wh.year","Year the water heater was installed",{t:"num",pick:"year",dk:1,opt:1})))+
   block("Electrical and plumbing",grid(fld(sy+"elec.amps","Electrical panel size",{t:"sel",opts:"amps",why:"It is printed on the panel door or the main breaker."}),fld(sy+"elec.updated","Has the panel or wiring been updated?",{t:"ynu"}),fld(sy+"plumb.mat","Supply pipes",{t:"sel",opts:"plumbMat"}))+
     fld("seller.hazards","Do you know of any of these in the home?",{t:"chips",opts:"hazards",opt:1,why:"Tick only what you know. Leave it blank if you are not sure."}))
 },
 work(){
  const sv=S.seller;
  let h=fld("seller.hasWork","In the last 10 years, have you replaced, repaired or added anything?",{t:"ynu",rr:1,why:"Think roof, windows, heating and cooling, water heater, flooring, a remodel or an addition."});
  if(sv.hasWork==="y")h+=block("Your projects",sv.work.map((x,i)=>rowCard((x.item||"Project")+(x.year&&x.year!=="?"?" ("+x.year+")":""),i,"seller.work",workFields("seller.work."+i,x))).join("")+'<button type="button" class="btn sec add" data-add="seller.work">Add a project</button>');
  if(isFull()){
    h+=fld("seller.hasInsp","Has anyone inspected the home or its systems?",{t:"ynu",rr:1,why:"A roof, sewer, radon or home inspection report can answer the appraiser's questions."});
    if(sv.hasInsp==="y")h+=block("Inspections",sv.insp.map((x,i)=>rowCard((L("inspTypes",x.type)||"Inspection"),i,"seller.insp",inspFields("seller.insp."+i))).join("")+'<button type="button" class="btn sec add" data-add="seller.insp">Add an inspection</button>');
  }
  return h
 },
 extras(){
  const sv=S.seller;let h="";
  h+=block("Other buildings",fld("seller.hasOutb","Is there a garage apart from the house, a shed, a shop or a guest unit?",{t:"ynu",rr:1})+
     (sv.hasOutb==="y"?fld("seller.outb","Which ones?",{t:"chips",opts:"outbuildings",rr:1}):"")+
     (sv.hasOutb==="y"&&sv.outb.adu?aduFields():""));
  h+=block("Pool, deck and other extras",fld("seller.amen","What does the property have?",{t:"chips",opts:"amenities",opt:1,rr:1})+
     OPTIONS.amenities.filter(a=>sv.amen[a.v]).map(a=>fld("seller.amenDetail."+a.v,a.l+": type, material or year",{opt:1,max:80,ph:"Vinyl, 2018"})).join(""));
  h+=block("Energy and safety features",
     fld("seller.energy.solar","Does the home have solar panels?",{t:"ynu",rr:1})+
     (sv.energy.solar==="y"?grid(fld("seller.energy.own","Are they owned, financed or leased?",{t:"sel",opts:"solarOwn",why:"Leased panels are reported differently from owned ones."}),fld("seller.energy.size","System size (kW)",{opt:1,dk:1,max:12})):"")+
     grid(fld("seller.energy.cert","Energy certificate or rating",{t:"sel",opts:"certs",opt:1}),fld("seller.energy.certDoc","Do you have the paperwork?",{t:"seg",opts:"yn",opt:1}))+
     fld("seller.eff","Other energy features",{t:"chips",opts:"efficiency",opt:1})+
     fld("seller.mit","Protection from fire, flood or earthquake",{t:"chips",opts:"mitigation",opt:1})+
     fld("seller.osafe","Other safety and drainage features",{t:"chips",opts:"otherSafety",opt:1}));
  h+=block("Accessibility features",fld("seller.access","Does the home have any of these?",{t:"chips",opts:"accessibility",opt:1,why:"The appraiser reports accessibility features. List what the home has."}));
  h+=block("Business use",fld("seller.nonres","Do customers or staff visit a business in part of the home?",{t:"ynu",opt:1}));
  return h
 },
 docs(){
  const sv=S.seller;
  return callout("This is a list of what you have on hand, and you decide what to share. City and county offices often keep permit records, so you can ask them if you cannot find a copy.")+
   block("Papers",DOCS.map(d=>'<div class="docrow"><div class="dt"><strong>'+esc(d.l)+'</strong><span class="ask">Ask: '+esc(d.ask)+'</span></div>'+
     fld("seller.docs."+d.v+".have",d.l,{t:"seg",opts:[{v:"have",l:"I have it"},{v:"get",l:"I can get it"},{v:"no",l:"I don't have it"}],w:"cmp",sr:1})+
     fld("seller.docs."+d.v+".where","Where is the "+d.l.toLowerCase()+"?",{opt:1,max:60,ph:"Email, folder, drawer",w:"cmp",sr:1})+'</div>').join(""))
 },
 review(){return reviewBody()}
};
function tilesHtml(){
  const s=S.seller.sqft,a=+s.ag_fin||0,b=+s.bg_fin||0,n=(+s.ns_ag||0)+(+s.ns_bg||0);
  return '<div class="tile"><b>'+(a?a.toLocaleString():"-")+'</b><span>Finished above ground</span></div><div class="tile"><b>'+(b?b.toLocaleString():"-")+'</b><span>Finished in the basement</span></div>'+(isFull()?'<div class="tile"><b>'+(n?n.toLocaleString():"-")+'</b><span>Not regular living area</span></div>':'')
}
function rentalRows(){
  const rows=S.seller.rental.rows;
  return rows.map((r,i)=>{const b="seller.rental.rows."+i;return rowCard(r.unit||"Unit",i,"seller.rental.rows",grid(
    fld(b+".unit","Unit",{max:40}),fld(b+".beds","Bedrooms",{t:"num",pick:"0-10",opt:1}),fld(b+".baths","Baths",{t:"num",pick:"0-10",opt:1}),fld(b+".rent","Monthly rent",{t:"num",unit:"$",opt:1,comma:1}),
    fld(b+".status","Status",{t:"sel",opts:"rentStatus"}),fld(b+".leaseStart","Lease start",{opt:1,ph:"Month and year",max:20}),fld(b+".leaseEnd","Lease end",{opt:1,ph:"Month and year",max:20}),fld(b+".util","Who pays utilities",{t:"sel",opts:"rentUtil",opt:1}),
    fld(b+".concess","Any rent discounts?",{t:"ynu",opt:1}),fld(b+".furn","Is it furnished?",{t:"ynu",opt:1})))}).join("")+
   '<button type="button" class="btn sec add" data-add="seller.rental.rows">Add a unit</button>'+
   fld("seller.rental.meters","Does any unit have its own electric, gas or water meter?",{t:"ynu"})
}
function roomFields(b,x,workKey,isBath){
  const st=x.status,more=has(st)&&st!=="none"&&st!=="?";
  return grid(fld(b+".name","Name",{max:40}),(isBath?fld(b+".type","Type",{t:"sel",opts:"bathType",nosure:false}):""))+
   fld(b+".status","How much was updated",{t:"sel",opts:"updateStatus",rr:1,why:"Count work that changed how the room looks or works, like counters, cabinets, floors or fixtures."})+
   (more?fld(b+".when","When was the most recent work",{t:"sel",opts:"timeFrame"})+fld(b+".upd","What changed",{t:"chips",opts:workKey,opt:1}):"")+
   fld(b+".cond","Condition today",{t:"sel",opts:"condition",why:"Pick what you see now."})+
   (more?proofBlock(b+".proof",!isFull()):"")+
   fld(b+".note","Anything else",{t:"ta",rows:2,opt:1,ph:"A fact, like: new tub in 2022"})
}
function quickTile(it){
  const q=S.seller.quick[it.v]||{},b="seller.quick."+it.v;
  let h='<div class="qt'+(q.on?" on":"")+'"><label class="chip big"><input type="checkbox" data-p="'+b+'.on" data-rr="1"'+(q.on?" checked":"")+'><span>'+esc(it.l)+'</span></label>';
  if(q.on){
    h+='<div class="qb">'+(it.note&&+S.seller.prop.year&&+S.seller.prop.year<1978?'<p class="why">'+esc(it.note)+'</p>':"")+
      fld(b+".status","Where does it stand?",{t:"seg",opts:"fixStatus",rr:1})+
      grid(fld(b+".where","Where is it?",{opt:1,max:60,ph:"Back deck, upstairs hall"}),fld(b+".affect","Could it affect the safety or structure of the home?",{t:"ynu",opt:1,why:"The appraiser decides this. Your best guess helps."}))+
      (q.status==="will"||q.status==="no"?fld(b+".cost","Estimated cost to repair",{t:"num",unit:"$",comma:1,opt:1,why:"Your best guess or a quote. It prints on the prep sheet only, never in the appraiser packet."}):"")+
      (q.status==="fixed"?proofBlock(b+".proof",!isFull()):"")+'</div>'}
  return h+'</div>'
}
function issueFields(b,x){
  return grid(fld(b+".sec","Area",{t:"sel",opts:"sections",nosure:false}),fld(b+".feature","What is it?",{max:60}),fld(b+".loc","Where is it?",{opt:1,max:60}))+
   fld(b+".desc","What you know about it",{t:"ta",rows:2,opt:1,ph:"A fact, like: stain on the ceiling below the upstairs bath"})+
   fld(b+".affect","Could it affect the safety or structure of the home?",{t:"ynu",opt:1})+
   fld(b+".status","Where does it stand?",{t:"seg",opts:"fixStatus",rr:1})+(x.status==="will"||x.status==="no"?fld(b+".cost","Estimated cost to repair",{t:"num",unit:"$",comma:1,opt:1,why:"Your best guess or a quote. It prints on the prep sheet only, never in the appraiser packet."}):"")+(x.status==="fixed"?proofBlock(b+".proof",!isFull()):"")
}
function workFields(b,x){
  return fld(b+".kind","What kind of work",{t:"seg",opts:"workKind"})+
   grid(fld(b+".item","What it was",{t:"sel",opts:OPTIONS.workItems.map(w=>({v:w.v,l:w.v})),nosure:false}),fld(b+".year","Year",{t:"num",pick:"year",dk:1}))+
   fld(b+".what","What was done",{t:"ta",rows:2,opt:1,ph:"A fact, like: tear-off and new asphalt shingles"})+
   fld(b+".cost","Cost",{t:"num",unit:"$",opt:1,comma:1,why:"Optional. It prints only if you choose to include dollar amounts."})+
   proofBlock(b+".proof",!isFull())
}
function inspFields(b){
  return grid(fld(b+".type","Type",{t:"sel",opts:"inspTypes",nosure:false}),fld(b+".date","Date",{opt:1,ph:"Month and year",dk:1,max:20}),fld(b+".by","Inspector or company",{opt:1,max:60}),fld(b+".result","Result",{t:"sel",opts:"inspResult",opt:1}))+
   grid(fld(b+".report","Do you have the report?",{t:"seg",opts:"yn",opt:1}),fld(b+".where","Where is it?",{opt:1,max:60}))
}
function aduFields(){
  const b="seller.adu";
  return '<div class="sub"><strong>Guest house or apartment (ADU)</strong>'+grid(
    fld(b+".sqft","Size",{t:"num",unit:"sq ft",dk:1,comma:1}),fld(b+".beds","Bedrooms",{t:"num",pick:"0-10"}),fld(b+".baths","Baths",{t:"num",pick:"0-10"}),fld(b+".kitchen","Does it have its own kitchen?",{t:"seg",opts:"yn"}),
    fld(b+".entry","How do you get in?",{t:"sel",opts:"aduEntry"}),fld(b+".addr","Does it have its own mailing address?",{t:"ynu"}),
    fld(b+".meters","Does it have its own meters?",{t:"ynu"}),fld(b+".rented","Is it rented?",{t:"ynu"}),
    fld(b+".permit","Does it have a city permit or registration?",{t:"ynu",rr:1,why:"This paper shows the city approved the unit."}),
    (S.seller.adu.permit==="y"?fld(b+".permitNo","Permit or registration number",{opt:1,max:40}):""))+'</div>'
}

/* ---------- gaps and results ---------- */
function gaps(){
  const sv=S.seller,P=sv.prop,g=[],add=(t,s)=>g.push({t,s});
  if(!has(P.addr))add("Street address","home");
  if(!has(P.type))add("Type of home","home");
  if(!has(P.year))add("Year built","home");
  if(!has(P.beds))add("Number of bedrooms","home");
  if(!has(P.fullBaths)&&!has(P.halfBaths)&&!has(P.threeQBaths)&&!sv.baths.length)add("Number of bathrooms","home");
  if(!has(sv.sqft.ag_fin)&&!has(sv.sqft.bg_fin))add("Finished square footage","area");
  if(!sv.kitchens.length||!sv.kitchens.some(k=>has(k.status)))add("How much your kitchen was updated","kb");
  if(sv.baths.length?!sv.baths.every(b=>has(b.status)):false)add("How much your bathrooms were updated","kb");
  if(!has(sv.hasProblems))add("Whether you know of any problems","issues");
  if(!has(sv.hasWork))add("Updates in the last 10 years","work");
  if(!has(getP(S,"seller.sys.roof.band"))&&!has(getP(S,"seller.sys.roof.age")))add("Roof age","areas");if(!has(getP(S,"seller.beds.main"))&&!has(getP(S,"seller.beds.upper"))&&!has(getP(S,"seller.beds.below")))add("Bedrooms on each level","areas");
  if(sv.rental.any==="y"&&!sv.rental.rows.length)add("Rental units","home");
  return g
}
const probCount=()=>OPTIONS.problems.filter(p=>(S.seller.quick[p.v]||{}).on).length+S.seller.issues.filter(i=>has(i.feature)).length;
function docRow(title,desc,btns){return '<li class="dr"><div class="dtx"><h4>'+esc(title)+'</h4><p>'+desc+'</p></div><div class="rowbtn">'+btns+'</div></li>'}
function oBtn(doc,label,how,cls){return '<button type="button" class="btn '+(cls||"sec")+'" data-act="out" data-doc="'+doc+'" data-how="'+how+'">'+label+'</button>'}
function sheetsHtml(){
  const ad=S.seller.prop.addr||"Your home";
  const ln='<span class="sl"></span><span class="sl"></span><span class="sl s"></span>';
  return '<div class="sheets" aria-hidden="true"><div class="sheet s2"><b>Prep sheet</b>'+ln+'</div><div class="sheet s1"><b>Packet for the appraiser</b><span class="ad">'+esc(ad)+'</span>'+ln+'<span class="sl"></span></div></div>'
}
function reviewBody(){
  const sv=S.seller,g=gaps(),sh=sv.share,ag=agentName();
  const probs=probCount(),det=isFull();
  const tile=(n,l)=>'<div class="tile"><b>'+n+'</b><span>'+l+'</span></div>';
  let h='<div class="results"><p class="lab">Your results</p><h2 id="resH" tabindex="-1">'+(g.length?"Your packet is ready, with a few blanks":"Your packet is ready")+'</h2>'+
   '<p class="lead">Your answers are now a packet your agent can hand to the appraiser, and one prep sheet for you and your agent. Anything you skipped is marked as not answered.</p>'+
   '<div class="rs-top">'+sheetsHtml()+'<div class="tiles tiles4">'+tile(sv.kitchens.length,sv.kitchens.length===1?"Kitchen":"Kitchens")+tile(sv.baths.length,sv.baths.length===1?"Bathroom":"Bathrooms")+tile(probs,probs===1?"Problem listed":"Problems listed")+tile(sv.work.length,sv.work.length===1?"Project listed":"Projects listed")+'</div></div>';
  h+='<section class="blk" aria-labelledby="nxH"><h3 id="nxH">What to do next</h3><ol class="nexts">'+
   '<li><div class="nx"><h4>Send the packet to my agent</h4>'+(packetMailOn()?mailPacketHtml():'<p>'+esc(hasAgent()?ag+" gives it to the appraiser.":"Your agent gives it to the appraiser.")+' The button opens an email with the packet ready to attach.</p><div class="rowbtn"><button type="button" class="btn pri" data-act="sendAgent">Send to my agent</button></div>')+'</div></li>'+
   '<li><div class="nx"><h4>Read the prep sheet with your agent</h4><p>It lists what to fix first, the papers to find, what to do on visit day, and notes for your talk about the seller disclosure.</p><div class="rowbtn">'+oBtn("review","Download the prep sheet","pdf")+'</div></div></li>'+
   (CFG.showFinancing?'<li><div class="nx"><h4>Ask a lender about financing</h4><p>If you plan to buy, sell or refinance, you can ask for a quick financing check. It is optional.</p><div class="rowbtn"><button type="button" class="btn sec" data-go="fin">Get financing info</button></div></div></li>':'')+
   '</ol></section>';
  h+='<section class="blk" aria-labelledby="dcH"><h3 id="dcH">Everything you are getting</h3><p class="lab sm">Two documents</p><ul class="docs">'+
   docRow("Appraiser packet","Your answers, your updates and repairs with proof, and a list of papers. It states facts and offers no opinion of value.",oBtn("packet","Preview","preview")+oBtn("packet","Download PDF","pdf")+oBtn("packet","Print","print")+(canShareFiles()?oBtn("packet","Share","share"):""))+
   docRow("Prep sheet for you and your agent","What to fix first, papers to find, visit day, and notes for the seller disclosure talk. It is not the legal disclosure form, and it does not go to the appraiser.",oBtn("review","Download PDF","pdf")+oBtn("review","Preview","preview")+oBtn("review","Print","print"))+
   '</ul><p class="why">'+(leadTo()?'<button type="button" class="lnk" data-act="emailAgent">Email my agent a short note</button> (counts only, no details). ':'')+'Send a copy of the packet to your lender when the appraisal is ordered.</p></section>';
  if(g.length)h+='<section class="blk"><h3>A few things you can still add</h3><ul class="plain golist">'+g.map(x=>'<li><button type="button" class="lnk" data-act="step" data-step="'+x.s+'">'+esc(x.t)+'</button></li>').join("")+'</ul></section>';
  h+='<section class="blk" aria-labelledby="mdH"><h3 id="mdH">Add more detail</h3><p class="why">'+(det?"These extra rooms are open now. Each one makes the packet stronger.":"The packet gets stronger with the roof and systems, the lot, extras like a guest unit, and your papers. Each one is optional, and it opens four more rooms on your plan.")+'</p>'+
   (det?'<ul class="plain golist">'+DETAIL.map(s=>'<li><button type="button" class="lnk" data-act="step" data-step="'+s.id+'">'+esc(s.t)+'</button> <span class="small">'+(stepFrac(s.id)>=.99?"finished":stepFrac(s.id)>0?"started":"not started")+'</span></li>').join("")+'</ul>':'<div class="rowbtn"><button type="button" class="btn sec" data-act="addDetail">Add more detail</button></div>')+'</section>';
  h+='<details class="more"><summary>Add your name and details to the cover</summary><div class="dbody">'+grid(
    fld("seller.meta.cname","Your name",{opt:1,am:"name",max:60}),fld("seller.meta.cphone","Phone",{t:"tel",opt:1,am:"tel"}),fld("seller.meta.cemail","Email",{t:"email",opt:1,am:"email"}),
    fld("seller.meta.order","Appraisal order or file number",{opt:1,max:40}),fld("seller.meta.appraiser","Appraiser or appraisal company",{opt:1,max:60}),fld("seller.meta.inspect","Visit date",{opt:1,ph:"If you know it",max:30}))+
    fld("seller.meta.access","How the appraiser gets in",{t:"ta",rows:2,opt:1,ph:"Gate code from the agent, weekdays after 10",max:200})+'<p class="why">These details print on the first page. Leave any of them blank.</p></div></details>';
  h+='<details class="more"><summary>Choose what goes in the packet</summary><div class="dbody"><div class="chips col">'+
    '<label class="chip wide"><input type="checkbox" data-p="seller.share.permits"'+(sh.permits?" checked":"")+'><span>Include permit numbers</span></label>'+
    '<label class="chip wide"><input type="checkbox" data-p="seller.share.contact"'+(sh.contact?" checked":"")+'><span>Include my contact details</span></label>'+
    '<label class="chip wide"><input type="checkbox" data-p="seller.share.costs"'+(sh.costs?" checked":"")+'><span>Include dollar amounts for project costs, rent and HOA dues</span></label></div></div></details>';
  h+='<details class="more"><summary>Save, load or clear your answers</summary><div class="dbody"><div class="rowbtn"><button type="button" class="btn sec" data-act="saveFile">Save a copy to this device</button><label class="btn sec fileb">Load a saved copy<input type="file" accept="application/json,.json" data-act-file="load" class="sr"></label><button type="button" class="btn sec" data-act="clear">Clear my answers</button></div><p class="why">A saved copy lets you finish on another phone or computer. It stays on your device.</p></div></details>';
  return h+'</div>'
}
ACTIONS.sendAgent=async(b)=>{
  if(canShareFiles()){await deliver(MODELS.packet(),b,true);return}
  await deliver(MODELS.packet(),b);
  if(leadTo())mailAgent(true)
};
function roofAgeText(r){if(!r)return"";return[LO("roofAge",r.band),has(r.year)?"replaced "+r.year:"",has(r.age)?r.age+" years":""].filter(Boolean).join(", ")}
function garageRows(sv){
  const bd=sv.beds||{},gr=sv.garage||{},pk=sv.parking||{},t=pk.types||{},R=[],add=(k,v)=>{if(has(v)&&String(v)!=="")R.push([k,String(v)])};
  add("Bedrooms, main level",bd.main);add("Bedrooms, upper levels",bd.upper);add("Bedrooms, below ground",bd.below);
  const GN={att:"Attached",built:"Built-in (including basement)",det:"Detached"},gk=["att","built","det"].filter(k=>t[k]).map(k=>GN[k]);
  if(gk.length||has(gr.spaces))add("Garage",[gk.join(" and "),has(gr.spaces)?gr.spaces+(String(gr.spaces)==="1"?" space":" spaces"):"",has(gr.sqft)?gr.sqft+" sq ft":""].filter(Boolean).join(", "));
  add("Garage condition",LO("condition",gr.cond));
  if(gr.dmg==="y")add("Garage damage or problems",gr.dmgNote||"Yes");
  if(gr.conv==="y")add("Garage turned into living space",[gr.convYear?"in "+gr.convYear:"",gr.convPermit?LO("permit",gr.convPermit):""].filter(Boolean).join(", ")||"Yes");
  if(t.car)add("Carport","Yes");if(t.rv)add("RV or boat parking","Yes");
  if(has(pk.drive)||has(pk.surface))add("Driveway",[has(pk.drive)?pk.drive+" spaces":"",LO("driveSurface",pk.surface)].filter(Boolean).join(", "));
  if(has(pk.spaces)&&!has(pk.drive))add("Parking spaces",pk.spaces);
  add("Parking details",pk.detail);return R
}
function canShareFiles(){try{if(!navigator.canShare||!navigator.share||typeof File==="undefined")return false;return navigator.canShare({files:[new File([new Blob(["x"])],"a.pdf",{type:"application/pdf"})]})}catch(e){return false}}
ACTIONS.clear=(b)=>{if(b.dataset.arm){S.seller=newSeller();save();delete b.dataset.arm;renderSeller();toast("Your answers are cleared");return}b.dataset.arm="1";b.textContent="Tap again to clear everything";setTimeout(()=>{if(b.dataset.arm){delete b.dataset.arm;b.textContent="Clear my answers"}},4000)};
ACTIONS.saveFile=()=>{const blob=new Blob([JSON.stringify({apt:2,seller:S.seller,buyer:S.buyer,saved:new Date().toISOString()})],{type:"application/json"});dlBlob(blob,"Appraisal-Prep-saved-"+isoDate()+".json");toast("Saved a copy to your device")};
function onFile(e){const el=e.target;if(el.dataset.actFile!=="load"||!el.files[0])return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(o.apt!==2||!o.seller)throw 0;S.seller=o.seller;if(o.buyer)S.buyer=o.buyer;store.set("apt:seller2",S.seller);store.set("apt:buyer2",S.buyer);loadState();renderSeller();toast("Loaded your saved answers")}catch(x){toast("That file is not a saved copy from this tool.")}};r.readAsText(el.files[0])}
function dlBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),6000)}
function mailAgent(attached){const sv=S.seller;openMail(leadTo(),"Appraisal prep for "+(sv.prop.addr||"my home"),["Hi "+agentName()+",","","I went through the appraisal prep tool for "+(sv.prop.addr||"my home")+".","Kitchens: "+sv.kitchens.length+", bathrooms: "+sv.baths.length+", problems listed: "+probCount()+", projects listed: "+sv.work.length+".","",attached?"I downloaded the packet and will attach it to this email.":"I can send you the packet if you want it.",(sv.meta.cname||"")].join("\n"))}
ACTIONS.emailAgent=()=>mailAgent(false);
function openMail(to,subject,body){const u="mailto:"+String(to).split(",").map(x=>encodeURIComponent(x.trim()).replace(/%40/g,"@")).join(",")+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}

/* ================= 4. BUYER WALK-THROUGH ================= */
const BUY_ITEMS=BUY_SECTIONS.flatMap(s=>s.items.map(i=>({id:i[0],t:i[1],h:i[2],risk:!!i[3],q:i[4],sec:s.t})));
const BUY_ROOMS=BUY_SECTIONS.map(s=>s.id).concat("facts");
const newHome=addr=>({id:uid(),addr:addr||"",facts:{},items:{},notes:""});
const curIdx=()=>S.buyer.homes.findIndex(h=>h.id===S.ui.bHome);
const curHome=()=>S.buyer.homes[curIdx()]||null;
function homeStats(h){
  let good=0,watch=0,repair=0,unsure=0,none=0;const wl=[],rl=[],ul=[];
  BUY_ITEMS.forEach(it=>{const x=h.items[it.id]||{};if(x.v==="g")good++;else if(x.v==="w"){watch++;wl.push(it)}else if(x.v==="p"){repair++;rl.push(it)}else if(x.v==="u"){unsure++;ul.push(it)}else none++});
  return{good,watch,repair,unsure,none,wl,rl,ul,total:BUY_ITEMS.length,rated:BUY_ITEMS.length-none}
}
function buyerQuestions(h){
  const q=[];BUY_ITEMS.forEach(it=>{const x=h.items[it.id]||{};if((x.v==="w"||x.v==="p"||x.v==="u")&&it.q)q.push(it.q)});
  return Array.from(new Set(q.concat(BUY_BASE_Q)))
}
function renderBuyer(keep){
  const v=S.ui.bView,h=curHome();
  let body="";
  if(v==="list"||!h)body=buyerList();else if(v==="check")body=buyerCheck(h);else if(v==="sum")body=buyerSum(h);else if(v==="cmp")body=buyerCmp();
  const showPlan=h&&v==="check";
  $("#v-buyer").innerHTML=(showPlan?'<div class="wiz buyer"><aside class="wz-plan" aria-label="Rooms to check"><div class="plan-hd"><span class="ptitle">Rooms to check</span><span class="pc"><b id="bpct">'+Math.round(100*homeStats(h).rated/BUY_ITEMS.length)+'%</b></span></div>'+planHTML("buyer")+'</aside><div class="wz-main">':'')+
   '<div class="stepbody'+(showPlan?'':' solo')+'">'+body+'</div>'+(showPlan?'</div></div>':'');
  if(!keep){const e=$("#bH");if(e)e.focus({preventScroll:true});window.scrollTo(0,rootTop())}
  if(showPlan)paintPlan()
}
function buyerList(){
  const hs=S.buyer.homes;
  return '<p class="lab">Buying</p><h2 id="bH" tabindex="-1">Homes you are touring</h2><p class="why lead">Walk through each home room by room and mark what you see as Looks fine, Needs a closer look, Problem seen or Can\u2019t tell. Your notes help your agent compare homes, and help the appraiser when the listing does not say. You finish with a short list of questions for the seller. Everything stays on this device.</p><p class="why">'+BUYER_FOOT+'</p>'+
   '<div class="addrow"><div class="f"><label class="lb" for="newHome">Address or nickname</label><input id="newHome" type="text" autocomplete="off" maxlength="80" placeholder="123 Main St, or the blue house"></div><button type="button" class="btn pri" data-act="addHome">Add this home</button></div><div class="soft" id="newHomeErr" role="alert"></div>'+
   (hs.length?'<ul class="hlist">'+hs.map((h,i)=>{const st=homeStats(h);return '<li class="hrow"><button type="button" class="hmain" data-act="openHome" data-id="'+h.id+'"><strong>'+esc(h.addr)+'</strong><span>'+st.rated+' of '+st.total+' checked, '+st.repair+' possible repairs</span></button><button type="button" class="lnk rm" data-rm="buyer.homes:'+i+'">Remove</button></li>'}).join("")+'</ul>':'<p class="why">No homes yet. Add the first one above.</p>')+
   '<div class="rowbtn">'+(hs.length>1?'<button type="button" class="btn sec" data-act="bCmp">Compare homes</button>':'')+'<button type="button" class="btn sec" data-act="out" data-doc="blank" data-how="pdf">Download a blank checklist</button><button type="button" class="btn sec" data-act="out" data-doc="blank" data-how="print">Print a blank checklist</button></div>'
}
ACTIONS.addHome=()=>{const i=$("#newHome"),v=(i.value||"").trim();if(!v){$("#newHomeErr").textContent="Add an address or a nickname so you can find this home later.";i.focus();return}const h=newHome(v);S.buyer.homes.push(h);S.ui.bHome=h.id;S.ui.bView="check";S.ui.bRoom="out";save();renderBuyer()};
ACTIONS.openHome=(b,d)=>{S.ui.bHome=d.id;S.ui.bView="check";S.ui.bRoom=S.ui.bRoom||"out";renderBuyer()};
ACTIONS.bList=()=>{S.ui.bView="list";renderBuyer()};
ACTIONS.bSum=()=>{S.ui.bView="sum";renderBuyer()};
ACTIONS.bCheck=()=>{S.ui.bView="check";renderBuyer()};
ACTIONS.bCmp=()=>{S.ui.bView="cmp";renderBuyer()};
ACTIONS.bRoom=(b,d)=>{S.ui.bRoom=d.room2;renderBuyer()};
ACTIONS.bNext=()=>{const i=BUY_ROOMS.indexOf(S.ui.bRoom||"out");if(i<BUY_ROOMS.length-1){S.ui.bRoom=BUY_ROOMS[i+1];renderBuyer()}else{S.ui.bView="sum";renderBuyer()}};
ACTIONS.bPrev=()=>{const i=BUY_ROOMS.indexOf(S.ui.bRoom||"out");if(i>0){S.ui.bRoom=BUY_ROOMS[i-1];renderBuyer()}else{S.ui.bView="list";renderBuyer()}};
const roomTitle=id=>id==="facts"?"Numbers and notes":BUY_SECTIONS.find(s=>s.id===id).t;
function buyerCheck(h){
  const i=curIdx(),b="buyer.homes."+i,room=BUY_ROOMS.includes(S.ui.bRoom)?S.ui.bRoom:"out",ri=BUY_ROOMS.indexOf(room);
  S.ui.bRoom=room;
  const last=ri===BUY_ROOMS.length-1,st=homeStats(h);
  let body;
  if(room==="facts"){
    body=block("Numbers to ask the seller",grid(BUY_FACTS.map(f=>fld(b+".facts."+f[0],f[1],{t:"num",dk:1,opt:1})).join("")+fld(b+".facts.winYear","Year the windows were replaced",{t:"num",pick:"year",dk:1,opt:1})+fld(b+".facts.kitchenWhen","When the kitchen was last updated",{t:"sel",opts:"timeFrame",opt:1})+fld(b+".facts.bathWhen","When the bathrooms were last updated",{t:"sel",opts:"timeFrame",opt:1})+fld(b+".facts.solar","Does it have solar panels?",{t:"ynu",opt:1})+fld(b+".facts.adu","Is there a guest house or ADU?",{t:"ynu",opt:1})),"Ask the seller, or read the labels on the equipment. The appraiser will ask for the same facts.")+
     block("Your notes",fld(b+".notes","Notes",{t:"ta",rows:3,opt:1,max:800,ph:"What stood out, in your own words"}));
  }else{
    const s=BUY_SECTIONS.find(x=>x.id===room);
    body='<p class="why" id="rcnt">'+s.items.filter(it=>(h.items[it[0]]||{}).v).length+' of '+s.items.length+' checked. Skip anything you did not look at.</p>'+s.items.map(it=>triRow(b,h,it)).join("")
  }
  const nextName=last?"":roomTitle(BUY_ROOMS[ri+1]);
  return '<p class="lab" id="btxt">Room '+(ri+1)+' of '+BUY_ROOMS.length+' &middot; '+esc(h.addr||"Home")+'</p><h2 id="bH" tabindex="-1">'+esc(roomTitle(room))+'</h2><span class="sr" id="bsr">'+st.rated+' of '+st.total+' checked</span><div class="soft-track"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(100*st.rated/st.total)+'" aria-label="Checked"><i id="bfill" style="width:'+Math.round(100*st.rated/st.total)+'%"></i></div></div>'+body+
   '<div class="bar-act"><button type="button" class="btn sec" data-act="bPrev">'+(ri===0?"All homes":"Back")+'</button>'+(last?'<button type="button" class="btn pri" data-act="bSum">See my summary</button>':'<button type="button" class="btn pri" data-act="bNext">Next: '+esc(nextName)+'</button>')+'</div><div class="skiprow"><button type="button" class="lnk" data-act="bSum">Skip to my summary</button><span class="sv" id="saveNote">Saved on this device</span></div>'
}
function triRow(b,h,it){
  const x=h.items[it[0]]||{},id=idOf(b+".items."+it[0]);
  return '<div class="tri"><div class="tt"><strong>'+esc(it[1])+'</strong><span class="why">'+esc(it[2])+'</span></div>'+
   '<div class="seg tri3" role="radiogroup" aria-label="'+esc(it[1])+'">'+[["g","Looks fine"],["w","Needs a closer look"],["p","Problem seen"],["u","Can\u2019t tell"]].map(o=>'<label class="sg t-'+o[0]+'"><input type="radio" name="'+id+'" data-p="'+b+'.items.'+it[0]+'.v" value="'+o[0]+'"'+(x.v===o[0]?" checked":"")+'><span>'+o[1]+'</span></label>').join("")+'</div>'+
   ((x.v==="w"||x.v==="p"||x.v==="u")?fld(b+".items."+it[0]+".n","Note",{opt:1,max:120,ph:x.v==="u"?"What you could not see":"What you saw"}):"")+'</div>'
}
function buyerLive(){
  const h=curHome();if(!h||S.ui.bView!=="check")return;const st=homeStats(h),pc=Math.round(100*st.rated/st.total);
  const p=$("#bpct");if(p)p.textContent=pc+"%";const sr=$("#bsr");if(sr)sr.textContent=st.rated+" of "+st.total+" checked";const f=$("#bfill");if(f)f.style.width=pc+"%";const bar=$(".soft-track .bar");if(bar)bar.setAttribute("aria-valuenow",pc);
  const room=S.ui.bRoom,s=BUY_SECTIONS.find(x=>x.id===room),rc=$("#rcnt");if(s&&rc)rc.textContent=s.items.filter(it=>(h.items[it[0]]||{}).v).length+" of "+s.items.length+" checked. Skip anything you did not look at.";
  paintPlan();
  /* a note field appears for every answer except Looks fine: redraw only that row */
  $$(".tri").forEach(r=>{const inp=r.querySelector("input[type=radio]:checked"),hasNote=!!r.querySelector(".f"),need=!!(inp&&(inp.value==="w"||inp.value==="p"||inp.value==="u"));
    if(need!==hasNote){const radio=r.querySelector("input[type=radio]"),pp=radio.dataset.p.replace(/\.items\..*$/,""),iid=radio.dataset.p.split(".items.")[1].split(".")[0];
      const it=BUY_SECTIONS.flatMap(x=>x.items).find(i=>i[0]===iid),tmp=document.createElement("div");tmp.innerHTML=triRow(pp,h,it);const nr=tmp.firstChild;r.replaceWith(nr);const f2=nr.querySelector('input[type=radio]:checked');if(f2)f2.focus({preventScroll:true})}})
}
function buyerSum(h){
  const st=homeStats(h),qs=buyerQuestions(h);
  const li=a=>a.length?'<ul class="plain">'+a.map(it=>'<li><strong>'+esc(it.t)+'</strong>'+((h.items[it.id]||{}).n?': '+esc(h.items[it.id].n):"")+'</li>').join("")+'</ul>':'<p class="why">None marked.</p>';
  return '<p class="lab">Summary &middot; '+esc(h.addr||"Home")+'</p><h2 id="bH" tabindex="-1">What you found</h2><div class="tiles tiles5"><div class="tile"><b>'+st.good+'</b><span>Looks fine</span></div><div class="tile"><b>'+st.watch+'</b><span>Needs a closer look</span></div><div class="tile"><b>'+st.repair+'</b><span>Problem seen</span></div><div class="tile"><b>'+st.unsure+'</b><span>Can\u2019t tell</span></div><div class="tile"><b>'+st.none+'</b><span>Not checked</span></div></div>'+
   block("Problems to raise with the seller",li(st.rl),"The appraiser records known problems and says whether each one affects the home’s safety or soundness. Your lender decides what must be fixed, based on the loan and what the appraiser finds.")+
   block("Needs a closer look",li(st.wl))+
   block("Could not tell",li(st.ul),"Ask the listing agent about these, or have them checked at the inspection.")+
   '<p class="why">'+BUYER_FOOT+'</p>'+
   block("Questions for the seller",'<ul class="plain">'+qs.map(q=>'<li>'+esc(q)+'</li>').join("")+'</ul>')+
   '<div class="rowbtn"><button type="button" class="btn pri" data-act="out" data-doc="buyer" data-how="pdf">Download my summary</button><button type="button" class="btn sec" data-act="out" data-doc="buyer" data-how="print">Print</button>'+(leadTo()?'<button type="button" class="btn sec" data-act="emailBuyer">Email my agent</button>':'')+'<button type="button" class="btn sec" data-act="bCheck">Back to the checklist</button></div>'
}
ACTIONS.emailBuyer=()=>{const h=curHome();if(!h)return;const st=homeStats(h);openMail(leadTo(),"Home walk-through: "+h.addr,["Hi "+agentName()+",","","My notes on "+h.addr+": "+st.good+" look fine, "+st.watch+" need a closer look, "+st.repair+" problems seen, "+st.unsure+" I could not tell, "+st.none+" not checked.","","I can send you the summary if you want it."].join("\n"))};
function buyerCmp(){
  const hs=S.buyer.homes,rows=[["Home",h=>h.addr],["Problems seen",h=>homeStats(h).repair],["Needs a closer look",h=>homeStats(h).watch],["Can\u2019t tell",h=>homeStats(h).unsure],["Roof age",h=>val(h.facts.roofAge)],["Above ground sq ft",h=>val(h.facts.agFin)],["Basement sq ft",h=>val(h.facts.bgFin)],["Kitchen updated",h=>L("timeFrame",h.facts.kitchenWhen)],["Baths updated",h=>L("timeFrame",h.facts.bathWhen)],["Solar",h=>L("yn",h.facts.solar)||val(h.facts.solar)]];
  return '<p class="lab">Buying</p><h2 id="bH" tabindex="-1">Compare homes</h2><div class="tbl"><table><thead><tr>'+rows.map(r=>'<th scope="col">'+esc(r[0])+'</th>').join("")+'</tr></thead><tbody>'+hs.map(h=>'<tr>'+rows.map((r,i)=>(i===0?'<th scope="row">':'<td>')+esc(r[1](h))+(i===0?'</th>':'</td>')).join("")+'</tr>').join("")+'</tbody></table></div>'+
   '<div class="rowbtn"><button type="button" class="btn pri" data-act="out" data-doc="compare" data-how="pdf">Download comparison</button><button type="button" class="btn sec" data-act="bList">All homes</button></div>'
}

/* ================= 5. DOCUMENTS: one model, three renderers (preview, PDF, print) ================= */
const LINE_PACKET="Prepared from information supplied by the seller and shared by their agent. Not verified. No opinion of value is offered or requested.";
const BUYER_FOOT="This information was collected by a visual walk-through and from information provided by the listing and the listing agent. It has not been independently verified and is meant as general guidance only. It is not an appraisal, inspection, legal advice or an opinion of value, and it is not meant to influence an appraiser\u2019s independent opinion of value. Verify all information separately.";
const FOOT_COMMON="This information comes from the seller, shared through their agent. It describes the home\u2019s current condition and updates, has not been independently verified, and is meant as general guidance only. It is not an appraisal, inspection, legal advice or an opinion of value, and it is not meant to influence an appraiser\u2019s independent opinion of value. Verify all information separately.";
const addrOf=()=>{const p=S.seller.prop;const cs=[[p.city,p.state].filter(Boolean).join(", "),p.zip].filter(Boolean).join(" ");return[p.addr,cs].filter(Boolean).join(", ")};
const dash=v=>has(v)?val(v):"";
const sf=v=>v==="?"?"Not sure":commas(String(v));
function proofText(pr){
  if(!pr)return "";const sh=S.seller.share,o=[];
  if(pr.permit==="y")o.push("permit"+(sh.permits&&pr.permitNo?" "+pr.permitNo:""));else if(pr.permit==="nr")o.push("no permit required");else if(pr.permit==="n")o.push("no permit");
  const t=chipsText("proofTypes",pr.proof);if(t)o.push(t.toLowerCase());
  return o.join("; ")
}
const proofHas=pr=>!!(pr&&(pr.who||pr.date||pr.permitNo||pr.where||Object.keys(pr.proof||{}).length||pr.permit==="y"));
function mkIndex(){
  const rows=[];
  return{rows,ref(what,pr){if(!proofHas(pr))return "";const code="P"+(rows.length+1);const sh=S.seller.share;
    rows.push([code,what,[pr.who?pr.who:"",pr.doneBy?L("doneBy",pr.doneBy):""].filter(Boolean).join(", "),val(pr.date)||"",(pr.permit==="y"?"Permit"+(sh.permits&&pr.permitNo?" "+pr.permitNo:""):pr.permit==="nr"?"Not required":pr.permit==="n"?"No permit":""),(chipsText("proofTypes",pr.proof)||"")+(pr.where?" (kept: "+pr.where+")":"")]);
    return code}}
}
const SECT_PLAIN={Site:"Yard and lot","Dwelling Exterior":"Outside the house","Unit Interior":"Inside the house",Outbuilding:"Garage, shed or shop","Vehicle Storage":"Parking and garage","Subject Property Amenities":"Pool, deck and extras"};
const secOf=s=>s?(SECT_PLAIN[s]||s):"";
function statusText(x){
  if(x.status==="fixed")return "Fixed"+(x.proof&&x.proof.date?" ("+val(x.proof.date)+")":"");
  if(x.status==="will")return "Owner plans to fix";
  if(x.status==="no")return "Not planned";
  return "Open"
}
/* problems in one list, safety and health first */
function problemList(){
  const sv=S.seller,out=[];
  OPTIONS.problems.forEach(p=>{const q=sv.quick[p.v];if(q&&q.on)out.push({key:p.v,act:p.act,health:!!p.health,sec:p.sec,item:p.l,where:q.where,affect:q.affect,status:q.status,cost:q.cost,proof:q.proof,quick:true})});
  sv.issues.forEach(x=>{if(has(x.feature)||has(x.desc))out.push({key:x.id,health:false,sec:x.sec,item:x.feature||"Other",where:x.loc,desc:x.desc,affect:x.affect,status:x.status,cost:x.cost,proof:x.proof})});
  out.sort((a,b)=>(b.health-a.health));return out
}
const WHO_FIX={rail:"Carpenter or handyman",detect:"You (batteries or new units)",wire:"Licensed electrician",water:"Plumber or moisture specialist",hvac:"Heating and cooling technician",paint:"Lead-safe painter if built before 1978",pump:"Radon or plumbing contractor",roof:"Roofer",found:"Structural engineer, then a contractor",rot:"Carpenter",glass:"Window company",grade:"Landscaper or drainage contractor",floor:"Flooring installer",nofloor:"Flooring installer",outb:"Builder or handyman"};

function packetModel(){
  const sv=S.seller,P=sv.prop,sh=sv.share,m=sv.meta,sq=sv.sqft,B=[],ix=mkIndex();
  const money=v=>sh.costs&&has(v)&&v!=="?"?"$"+commas(String(v)):"";
  const LF=(k,v)=>{if(v==="?")return "Not sure";const f=(OPTIONS[k]||[]).find(a=>a.v===v);if(!f)return "";let t=f.o||f.l;if(k==="condition"||k==="condFin"||k==="updateStatus"||k==="updateOverall")t=t.replace(/\b([a-z]+)\b/g,(w,x,i)=>i>0&&/^(and|or|of|to|the|than)$/.test(w)?w:w[0].toUpperCase()+w.slice(1));else t=t[0].toUpperCase()+t.slice(1);return t};
  const roofF=r=>{if(!r)return"";return[LF("roofAge",r.band),has(r.year)?"replaced "+r.year:"",has(r.age)?r.age+" years":""].filter(Boolean).join(", ")};
  const sy=sv.sys||{};
  const yn=v=>v==="y"?"Yes":v==="n"?"No":v==="?"?"Not sure":"";
  const YN=(label,v)=>[label,v==="y"||v==="n"?v:"",v==="?"?"Not sure":""];
  const bar=t=>B.push({t:"bar",x:t}),sbar=t=>B.push({t:"sbar",x:t}),note=t=>B.push({t:"note",x:t});
  const fg=(x,cols)=>{const r=x.filter(p=>has(p[1])&&String(p[1])!=="");if(r.length)B.push({t:"fg",x:r,cols:cols||2});return r.length};
  const probs=problemList(),fixed=probs.filter(p=>p.status==="fixed").length;
  const attach={sfr:"Detached",town:"Attached",condo:"Attached (condominium)",multi:"Attached (2 to 4 units)",mfg:"Detached"}[P.type]||"";
  B.push({t:"line",x:LINE_PACKET});
  B.push({t:"h1",x:"Seller-Reported Property Information",sub:(addrOf()||"Address not given").toUpperCase()});
  B.push({t:"note",x:"Organized to follow the Uniform Residential Appraisal Report (UAD 3.6). Each section carries the form's own heading and terms, so an item here matches a place on the form. Quality and condition ratings, value, market and comparable-sale sections belong to the appraiser and are not part of this packet."});
  /* SUMMARY */
  bar("SUMMARY");
  const contact=sh.contact?[["Seller Contact",[m.cname,m.cphone,m.cemail].filter(Boolean).join(", ")]]:[];
  fg([["Property Address",addrOf()],["Date Prepared",todayStr()],["Prepared Through (Agent)",agentLine()],["Order or File Number",m.order],["Appraiser or Company",m.appraiser],["Inspection Date",m.inspect],["Occupancy",{owner:"Owner",tenant:"Tenant",vacant:"Vacant"}[P.occupancy]||""],["Seller-Reported Defects",sv.hasProblems==="n"?"None reported":(probs.length?String(probs.length):"")],["Reported as Fixed",probs.length?String(fixed):""],["Not Yet Fixed",probs.length?String(probs.length-fixed):""]].concat(contact));
  /* Property Description */
  bar("Property Description");
  fg([["Construction Method",P.type==="mfg"?"Manufactured":(P.type?"Site Built":"")],["Attachment Type",attach],["Year Built",dash(P.year)],["Levels",L("levels",P.levels)],["Units Excluding ADUs",P.type==="multi"?"2 to 4":(P.type?"1":"")],["Accessory Dwelling Units",sv.outb.adu?"1":(sv.hasOutb==="n"?"0":"")],["Lot Size",dash(P.lot)]]);
  /* Apparent Defects */
  bar("Apparent Defects, Damages, Deficiencies Requiring Action");
  note("The items listed below are reported by the seller as of the date prepared. The appraiser decides the recommended action and any cost to repair.");
  if(sv.hasProblems==="n")B.push({t:"p",x:"The seller reports no known defects, damages or deficiencies."});
  else if(!probs.length)B.push({t:"p",x:sv.hasProblems?"None listed.":"Not answered."});
  else{
    const ORD=["Site","Dwelling Exterior","Unit Interior","Outbuilding","Vehicle Storage","Subject Property Amenities"],rows=[];
    const secs=ORD.concat(Array.from(new Set(probs.map(p=>p.sec||"Other"))).filter(s=>ORD.indexOf(s)<0));
    secs.forEach(s=>{const list=probs.filter(p=>(p.sec||"Other")===s);if(!list.length)return;rows.push({g:s});
      list.forEach(p=>{const c=p.status==="fixed"?ix.ref(p.item,p.proof):"";rows.push([p.item,dash(p.where),(p.desc||"")+(p.health?(p.desc?" ":"")+"(safety or health item)":""),p.affect?(L("yn",p.affect)||"Not sure"):"",statusText(p),(c?c+" ":"")+(p.status==="fixed"?proofText(p.proof):"")])})});
    B.push({t:"table",plain:1,cols:[{h:"Feature",w:.22},{h:"Location",w:.12},{h:"Description",w:.24},{h:"Affects Soundness or Structural Integrity",w:.14},{h:"Seller-Reported Status",w:.14},{h:"Proof",w:.14}],rows});
    note("\"Owner plans to fix\" is the seller's stated plan, not completed work. Only items marked Fixed are described as done.")
  }
  /* Subject Property */
  bar("Subject Property");
  fg([["Physical Address",addrOf()],["Attachment Type",attach],["Special Tax Assessments",yn(P.special)],["New Construction (built within the last year, never lived in)",yn(P.newBuild)],["Space Turned Into Living Space",P.converted==="y"?["Yes",P.convertedNote].filter(Boolean).join(": "):yn(P.converted)]]);
  B.push({t:"yn",x:[YN("HOA or Planned Community (PUD)",P.hoaAny),YN("Condominium",P.type?(P.type==="condo"?"y":"n"):"")]});
  if(P.hoaAny==="y")fg([["HOA Name",P.hoaName],["HOA Dues",sh.costs&&P.hoaDues?"$"+commas(P.hoaDues)+" a month":""]]);
  /* Site */
  const si=sv.site,nonres=sv.nonres==="y"?"Part of the home is used for a business with visitors or staff":(sv.nonres==="n"?"None":"");
  if([P.lot,si.water,si.sewer,si.road,si.flood,si.broadband,nonres].some(x=>has(x)&&x!=="")||chipsText("nearby",si.nearby)||chipsText("views",si.views)){
    bar("Site");
    fg([["Total Site Size",dash(P.lot)],["Primary Access",L("road",si.road)],["Broadband Internet Available",L("broadband",si.broadband)],["Hazard Zone",si.flood==="y"?"Flood zone reported":(si.flood==="n"?"No hazard zone noted":(si.flood==="?"?"Not sure":""))],["Non-Residential Use",nonres]]);
    fg([["Sanitary Sewer",L("sewer",si.sewer)],["Water",L("water",si.water)]]);
    fg([["Site Influence (next to the property)",chipsText("nearby",si.nearby)],["View",chipsText("views",si.views)]],1)
  }
  /* Energy */
  {const en=[];if(sv.energy.solar==="y")en.push(["Known Renewable Energy Components","Solar panels, "+(L("solarOwn",sv.energy.own)||"ownership not given").toLowerCase()+(sv.energy.size?", "+val(sv.energy.size)+" kW":"")]);
   if(has(sv.energy.cert))en.push(["Green or Energy Efficiency Rating",L("certs",sv.energy.cert)+(sv.energy.certDoc==="y"?" (paperwork on hand)":"")]);
   const ef=chipsText("efficiency",sv.eff);if(ef)en.push(["Energy Efficient Features",ef]);
   const mi=chipsText("mitigation",sv.mit),os=chipsText("otherSafety",sv.osafe);if(mi)en.push(["Mitigation Features",mi]);if(os)en.push(["Other Safety Features",os]);
   if(en.length){bar("Energy Efficient and Green Features");B.push({t:"fg",x:en,cols:1})}}
  /* Dwelling Exterior */
  bar("Dwelling Exterior");
  fg([["Year Built",dash(P.year)],["Converted Area",P.converted==="y"?["Yes",P.convertedNote].filter(Boolean).join(": "):(P.converted==="n"?"None":"")]]);
  const ext=[],er=(f,d,a,c,x)=>{if(has(d)||has(a)||has(c)||has(x))ext.push([f,d,a,c,x])};
  er("Exterior Walls and Trim",L("wallMat",sy.walls&&sy.walls.mat),"",LF("condition",sy.walls&&sy.walls.cond),"");
  er("Foundation",L("foundType",sy.found&&sy.found.type),"",LF("condition",sy.found&&sy.found.cond),has(sy.found&&sy.found.issue)?"Known cracks or water: "+(L("yn",sy.found.issue)||"Not sure"):"");
  er("Roof",L("roofMat",sy.roof&&sy.roof.mat),roofF(sy.roof),LF("condition",sy.roof&&sy.roof.cond),has(sy.roof&&sy.roof.leak)?"Leaks: "+(L("yn",sy.roof.leak)||"Not sure"):"");
  er("Windows",L("winType",sy.win&&sy.win.type),has(sy.win&&sy.win.year)?"Replaced "+val(sy.win.year):"",LF("condition",sy.win&&sy.win.cond),"");
  if(ext.length){sbar("Exterior Features");B.push({t:"table",plain:1,cols:[{h:"Feature",w:.2},{h:"Detail",w:.24},{h:"Estimated Age or Year",w:.2},{h:"Condition Status",w:.18},{h:"Condition Comment",w:.18}],rows:ext})}
  const mech=[],mr=(f,d,a,x)=>{if(has(d)||has(a)||has(x))mech.push([f,d,a,x])};
  mr("Heating",L("heat",sy.hvac&&sy.hvac.heat),dash(sy.hvac&&sy.hvac.year),"");mr("Cooling",L("cool",sy.hvac&&sy.hvac.cool),"","");
  mr("Water Heater",L("whType",sy.wh&&sy.wh.type),dash(sy.wh&&sy.wh.year),"");
  mr("Electrical",L("amps",sy.elec&&sy.elec.amps),"",has(sy.elec&&sy.elec.updated)?"Updated: "+(L("yn",sy.elec.updated)||"Not sure"):"");
  mr("Plumbing",L("plumbMat",sy.plumb&&sy.plumb.mat),"","");
  if(mech.length){sbar("Mechanical System Details");B.push({t:"table",plain:1,cols:[{h:"System",w:.2},{h:"Detail",w:.3},{h:"Age or Year",w:.2},{h:"Comment",w:.3}],rows:mech})}
  {const hz=chipsText("hazards",sv.hazards);if(hz)note("Seller reports: "+hz+".")}
  /* Unit Interior */
  bar("Unit Interior");
  sbar("Area Breakdown");
  fg([["Finished Above Grade",has(sq.ag_fin)?sf(sq.ag_fin)+" Sq. Ft.":""],["Levels in Unit",L("levels",P.levels)],["Unfinished Above Grade",has(sq.ag_unf)?sf(sq.ag_unf)+" Sq. Ft.":""],["Occupancy",{owner:"Owner",tenant:"Tenant",vacant:"Vacant"}[P.occupancy]||""],["Finished Below Grade",has(sq.bg_fin)?sf(sq.bg_fin)+" Sq. Ft.":""],["Total Bedrooms",dash(P.beds)],["Unfinished Below Grade",has(sq.bg_unf)?sf(sq.bg_unf)+" Sq. Ft.":""],["Total Bathrooms - Full",dash(P.fullBaths)],["Area Data Source",[L("areaSource",sq.source),sq.measuredBy].filter(Boolean).join(": ")],["Total Bathrooms - Half",dash(P.halfBaths)],["Finished Above Grade, Not Regular Living Area",has(sq.ns_ag)?sf(sq.ns_ag)+" Sq. Ft.":""],["Total Bathrooms - Three-Quarter",dash(P.threeQBaths)],["Finished Below Grade, Not Regular Living Area",(lowCalc().ns?sf(lowCalc().ns)+" Sq. Ft.":(has(sq.ns_bg)?sf(sq.ns_bg)+" Sq. Ft.":""))],["Ceiling Height (main / upper / lower)",[sv.ceil.main,sv.ceil.upper,sv.ceil.lower].map(x=>has(x)?val(x):"-").join(" / ").replace(/^- \/ - \/ -$/,"")]]);
  {const nr=chipsText("nsReasons",sq.nsReasons)+(sq.nsNote?(chipsText("nsReasons",sq.nsReasons)?"; ":"")+sq.nsNote:"");
   fg([["Lowest Ceiling Point, Finished Basement",L("lowCeil",sv.ceil.low)],["Finished Below Grade (Nonstandard), Measured",lowCalc().ns?sf(lowCalc().ns)+" Sq. Ft. in "+lowCalc().n+" area(s)":""],["Under 5 ft, Not Counted",lowCalc().un?sf(lowCalc().un)+" Sq. Ft.":""],["Why Some Space Does Not Count",nr],["Walk Out (finished space below ground)",yn(sq.walkout)],["Bedrooms Below Grade",dash(sq.bgBeds)],["Basement Bedroom Windows Big Enough to Exit",yn(sq.egress)],["Permits for Finished Space or Additions",has(sq.permits)?yn(sq.permits)+(sh.permits&&sq.permitNo?", number "+sq.permitNo:""):""]])}
  const room=(r,k)=>[r.name||"",LF("updateStatus",r.status),LF("timeFrame",r.when)?LF("timeFrame",r.when):"",LF("condition",r.cond),chipsText(k,r.upd),(()=>{const c=ix.ref(r.name+" update",r.proof);return c?c+(proofText(r.proof)?" ("+proofText(r.proof)+")":""):""})()];
  const rr=sv.kitchens.map(r=>room(r,"kitchenWork")).concat(sv.baths.map(r=>room(r,"bathWork")));
  sbar("Kitchen and Bathroom Details");
  B.push(rr.length?{t:"table",plain:1,cols:[{h:"Room",w:.16},{h:"Update Status",w:.15},{h:"Time Frame",w:.12},{h:"Condition Status",w:.2},{h:"What Was Updated",w:.22},{h:"Proof",w:.15}],rows:rr}:{t:"p",x:"Not answered."});
  const fl=[];
  OPTIONS.floors.forEach(f=>{if((sv.floorTypes||{})[f.v]){const x=sv.floors[f.v]||{};fl.push(["Flooring",f.l,dash(x.year),LF("condFin",x.cond),has(x.where)?"Where: "+x.where:""])}});
  if(has(sy.wc&&sy.wc.cond)||has(sy.wc&&sy.wc.when))fl.push(["Walls and Ceiling","","",LF("condFin",sy.wc&&sy.wc.cond),has(sy.wc&&sy.wc.when)?"Last painted or repaired: "+LF("timeFrame",sy.wc.when):""]);
  if(fl.length||has(sv.flooringStatus)){sbar("Interior Features");
    if(fl.length)B.push({t:"table",plain:1,cols:[{h:"Feature",w:.18},{h:"Detail",w:.24},{h:"Year Updated",w:.14},{h:"Condition Status",w:.2},{h:"Condition Comment",w:.24}],rows:fl});
    if(has(sv.flooringStatus))fg([["Overall Update Status for Flooring",LF("updateOverall",sv.flooringStatus)]],1)}
  /* Vehicle Storage */
  {const gr=sv.garage||{},pk=sv.parking||{},t=pk.types||{},vs=[],GN={att:"Attached",built:"Built-in (including basement)",det:"Detached"},gk=["att","built","det"].filter(k=>t[k]).map(k=>GN[k]);
   if(gk.length||has(gr.spaces))vs.push(["Garage",dash(gr.spaces),[gk.join(" and "),has(gr.sqft)?gr.sqft+" Sq. Ft.":"",LF("condition",gr.cond),gr.dmg==="y"?"Damage or problems: "+(gr.dmgNote||"yes"):"",gr.conv==="y"?"Turned into living space"+(gr.convYear?" in "+gr.convYear:""):""].filter(Boolean).join("; ")]);
   if(t.car)vs.push(["Carport","Yes",""]);if(t.rv)vs.push(["RV or Boat Parking","Yes",""]);
   if(has(pk.drive)||has(pk.surface))vs.push(["Driveway",dash(pk.drive),LO("driveSurface",pk.surface)]);
   if(has(pk.spaces)&&!has(pk.drive))vs.push(["Parking",dash(pk.spaces),""]);
   if(has(pk.detail))vs.push(["Other parking details","",pk.detail]);
   if(vs.length){bar("Vehicle Storage");B.push({t:"table",plain:1,cols:[{h:"Storage",w:.24},{h:"Number of Parking Spaces",w:.24},{h:"Detail",w:.52}],rows:vs})}}
  /* Subject Property Amenities */
  {const am=OPTIONS.amenities.filter(a=>sv.amen[a.v]).map(a=>[a.l,sv.amenDetail[a.v]||""]),ac=chipsText("accessibility",sv.access);
   if(am.length||ac){bar("Subject Property Amenities");if(am.length)B.push({t:"table",plain:1,cols:[{h:"Subject Property Amenity",w:.4},{h:"Detail",w:.6}],rows:am});
    if(ac){sbar("Accessibility Features for Individuals with Disabilities");B.push({t:"p",x:ac})}}}
  /* Outbuilding and ADU */
  {const ob=chipsText("outbuildings",sv.outb);
   if((sv.hasOutb==="y"&&ob)||sv.outb.adu){bar("Outbuilding and Accessory Dwelling Unit");
    if(sv.hasOutb==="y"&&ob)fg([["Outbuilding",ob]],1);
    if(sv.outb.adu){const a=sv.adu;sbar("Accessory Dwelling Unit (ADU)");
     fg([["Finished Area",has(a.sqft)?val(a.sqft)+" Sq. Ft.":""],["Total Bedrooms",dash(a.beds)],["Total Bathrooms",dash(a.baths)],["Kitchen",a.kitchen?yn(a.kitchen):""],["Ingress/Egress",a.entry?L("aduEntry",a.entry):""],["Separate Postal Address",a.addr?yn(a.addr):""],["Utilities Separately Metered",a.meters?yn(a.meters):""],["Currently Rented",a.rented?yn(a.rented):""],["Permit or Registration",a.permit?yn(a.permit)+(sh.permits&&a.permitNo?", number "+a.permitNo:""):""]])}}}
  /* Rental Information */
  if(sv.rental.any==="y"&&sv.rental.rows.length){bar("Rental Information");B.push({t:"table",plain:1,cols:[{h:"Unit",w:.14},{h:"Bed / Bath",w:.1},{h:"Rent",w:.1},{h:"Status",w:.14},{h:"Lease",w:.18},{h:"Utilities",w:.14},{h:"Notes",w:.2}],rows:sv.rental.rows.map(r=>[r.unit||"",[r.beds,r.baths].map(x=>has(x)?x:"-").join(" / "),money(r.rent),L("rentStatus",r.status),[r.leaseStart,r.leaseEnd].filter(Boolean).join(" to "),L("rentUtil",r.util),[r.concess?"concessions: "+(L("yn",r.concess)||"not sure"):"",r.furn?"furnished: "+(L("yn",r.furn)||"not sure"):""].filter(Boolean).join("; ")])});if(sv.rental.meters)B.push({t:"p",x:"A unit has its own meter: "+(L("yn",sv.rental.meters)||"Not sure")})}
  /* Updates and improvements */
  const works=sv.work.slice().sort((a,b)=>(+b.year||0)-(+a.year||0));
  bar("Updates, Replacements and Upgrades");
  note("Supports the update status and time frame above and the improvements made since the last sale.");
  if(sv.hasWork==="n")B.push({t:"p",x:"The seller reports no work in the last 10 years."});
  else if(works.length)B.push({t:"table",plain:1,cols:[{h:"Year",w:.08},{h:"What",w:.28},{h:"Kind",w:.12},{h:"Done By",w:.18},{h:"Permit",w:.14},{h:"Proof",w:.2}],rows:works.map(w=>{const c=ix.ref((w.item||"Project")+(w.year?" "+w.year:""),w.proof);const pr=w.proof||{};return[dash(w.year),(w.item||"")+(w.what?": "+w.what:"")+(money(w.cost)?" ("+money(w.cost)+")":""),L("workKind",w.kind),[pr.who,pr.doneBy?L("doneBy",pr.doneBy):""].filter(Boolean).join(", "),pr.permit==="y"?"Yes"+(sh.permits&&pr.permitNo?", "+pr.permitNo:""):pr.permit==="nr"?"Not required":pr.permit==="n"?"No permit":"",(c?c+" ":"")+chipsText("proofTypes",pr.proof)]})});
  else B.push({t:"p",x:"Not answered."});
  /* inspections */
  const ins=sv.insp.filter(x=>x.type);
  if(sv.hasInsp==="y"&&ins.length){bar("Inspections and Reports");B.push({t:"table",plain:1,cols:[{h:"Type",w:.25},{h:"Date",w:.15},{h:"By",w:.25},{h:"Result",w:.2},{h:"Report on Hand",w:.15}],rows:ins.map(x=>{const c=ix.ref(L("inspTypes",x.type)+(x.date?" "+x.date:""),{who:x.by,date:x.date,where:x.where,proof:x.report==="y"?{insp:true}:{}});return[L("inspTypes",x.type),dash(x.date),dash(x.by),L("inspResult",x.result),(c?c+" ":"")+(x.report==="y"?"Yes":L("yn",x.report))]})})}
  else if(sv.hasInsp==="n"){bar("Inspections and Reports");B.push({t:"p",x:"The seller reports none."})}
  /* supporting documents */
  bar("Supporting Documents");
  if(ix.rows.length)B.push({t:"table",plain:1,cols:[{h:"Ref",w:.07},{h:"What It Covers",w:.27},{h:"Done By",w:.17},{h:"Date",w:.1},{h:"Permit",w:.14},{h:"Supporting Documents and Where Kept",w:.25}],rows:ix.rows});
  else B.push({t:"p",x:"No proof references were entered."});
  const dh=DOCS.filter(d=>(sv.docs[d.v]||{}).have==="have"),dg=DOCS.filter(d=>(sv.docs[d.v]||{}).have==="get");
  if(dh.length||dg.length)B.push({t:"p",x:"Supporting documents on hand: "+(dh.map(d=>d.l).join(", ")||"none marked")+(dg.length?". Can get: "+dg.map(d=>d.l).join(", "):"")+"."});
  B.push({t:"p",x:"Documents stay with the seller. Ask for any item by its reference number."});
  if(has(m.access)){sbar("Access");B.push({t:"p",x:m.access})}
  const un=gaps().map(g=>g.t).concat(stepsFor().filter(s=>sv.done[s.id]==="skip").map(s=>"Step skipped: "+s.t));
  if(un.length){sbar("Not Answered");B.push({t:"p",x:un.join("; ")+"."})}
  B.push({t:"keep",x:170});
  bar("Seller Statement");
  B.push({t:"box",x:"I provided this information in good faith. It does not state or suggest a value and does not limit the appraiser's own findings."});
  B.push({t:"sig",x:["Seller name"+(m.cname?": "+m.cname:""),"Signature","Date"]});
  return{title:"Appraiser packet",form:1,file:"Appraiser-Packet-"+slug(P.addr)+"-"+isoDate()+".pdf",headL:"Seller-Reported Property Information",headR:(addrOf()||"").toUpperCase(),hdrLine:LINE_PACKET,foot:FOOT_COMMON,foot2:agentLine(),blocks:B}
}

function reviewModel(agentCopy){
  const sv=S.seller,P=sv.prop,B=[],probs=problemList(),sh=sv.share;
  const open=probs.filter(p=>p.status!=="fixed");
  const owner=sv.meta.cname||"the owner";
  B.push({t:"h1",x:"Prep sheet",sub:(addrOf()||"Address not given")+" | "+todayStr()+" | Prepared for "+owner+" by "+agentName()});
  /* actions: safety first, then proof, then access */
  const acts=[];
  const actTxt=p=>(p.act||("Fix: "+p.item))+(p.where?" ("+p.where+")":"");
  open.filter(p=>p.health).forEach(p=>acts.push(actTxt(p)));
  sv.work.filter(w=>!proofHas(w.proof)).forEach(w=>acts.push("Find the receipt, permit or photos for the "+(w.year&&w.year!=="?"?w.year+" ":"")+(w.item||"project").toLowerCase()));
  open.filter(p=>!p.health).forEach(p=>acts.push(actTxt(p)));
  if(!has(sv.meta.access))acts.push("Write down how the appraiser gets in: gate, lockbox, best days and times");
  if(!open.some(p=>p.key==="detect"))acts.push("Check that every smoke and carbon monoxide detector works");acts.push("Clear a path to the attic, crawl space, panel and water heater");
  B.push({t:"h2",x:"Do these first"});B.push({t:"checks",x:acts.slice(0,5).map(t=>({t}))});
  if(acts.length>5){B.push({t:"h3",x:"Then"});B.push({t:"checks",x:acts.slice(5).map(t=>({t}))})}
  const fixTbl=list=>({t:"table",cols:[{h:"Item",w:.28},{h:"Where",w:.16},{h:"Status",w:.16},{h:"Who can fix it",w:.22},{h:"Estimated cost",w:.18}],rows:list.map(p=>[p.item,dash(p.where),statusText(p),WHO_FIX[p.key]||"A qualified contractor",has(p.cost)&&p.cost!=="?"?"$"+commas(String(p.cost)):"$__________"])});
  const hl=open.filter(p=>p.health),ot=open.filter(p=>!p.health);
  B.push({t:"h2",x:"Fix list"});
  if(!open.length)B.push({t:"p",x:"No open items listed."});
  if(hl.length){B.push({t:"h3",x:"Safety and health (do first)"});B.push(fixTbl(hl))}
  if(ot.length){B.push({t:"h3",x:"Everything else"});B.push(fixTbl(ot))}
  if(probs.length)B.push({t:"p",x:"The appraisal report has a place for items like these, so expect them to be written down."});
  B.push({t:"pb"});
  B.push({t:"h2",x:"Proof gaps"});
  const gp=[];
  sv.work.forEach(w=>{const pr=w.proof||{};const nm=(w.item||"Project")+(w.year&&w.year!=="?"?" "+w.year:"");if(pr.permit==="n")gp.push([nm,"No permit","Ask the contractor if one was needed, and ask the city what is on record."]);else if(!pr.permit||pr.permit==="?")gp.push([nm,"Permit not answered","Ask the contractor for the permit and final inspection, or the city building office."]);if(!Object.keys(pr.proof||{}).length)gp.push([nm,"No papers or photos listed","Find the invoice, receipt or photos."])});
  if(sv.sqft.permits==="n"||sv.sqft.permits==="?")gp.push(["Finished space or additions","Permit "+(sv.sqft.permits==="n"?"not pulled":"not sure"),"Ask the city whether a permit was pulled, and if the work was finaled."]);
  if(sv.outb.adu&&sv.adu.permit!=="y")gp.push(["Guest unit (ADU)","Permit or registration not confirmed","Ask the city what is on record for the unit."]);
  B.push(gp.length?{t:"table",cols:[{h:"Item",w:.28},{h:"What is missing",w:.3},{h:"What to ask",w:.42}],rows:gp}:{t:"p",x:"No gaps found in what you entered."});
  B.push({t:"h2",x:"Papers to find"});
  B.push({t:"checks",x:DOCS.map(d=>{const x=sv.docs[d.v]||{};return{t:d.l+(x.where?" (kept: "+x.where+")":"")+". Ask: "+d.ask,on:x.have==="have"}})});
  B.push({t:"p",x:"City and county offices often hold permit records."});
  const adu=[];if(sv.outb.adu)adu.push({t:"Guest unit: confirm entry, address, meters, rental status and city permit or registration"});if(sv.rental.any==="y")adu.push({t:"Rented space: collect leases and the current rent roll from the seller"});
  if(adu.length){B.push({t:"h2",x:"Guest unit and rental"});B.push({t:"checks",x:adu})}
  B.push({t:"h2",x:"Square footage check"});
  const sq=sv.sqft;
  B.push({t:"kv",x:[["Your finished above ground",has(sq.ag_fin)?sf(sq.ag_fin)+" sq ft":""],["Your finished below ground",has(sq.bg_fin)?sf(sq.bg_fin)+" sq ft":""],["Source",L("areaSource",sq.source)]]});
  B.push({t:"p",x:"If the listing or county record shows a different number, note the difference and where each number came from. "+"Agent: record the MLS or county number here: ______________"});
  B.push({t:"h2",x:"Questions an appraiser may ask"});
  const qs=["Which rooms are below ground, and how high are the ceilings?","When was each kitchen and bathroom last updated, and is there a receipt or permit?"];
  if(sv.rental.any==="y"||sv.outb.adu)qs.push("Is the guest or rented unit occupied, and under what lease?");
  if(open.length)qs.push("What is the status of the open items on your list?");
  B.push({t:"checks",x:qs.map(t=>({t}))});
  B.push({t:"h2",x:"Day of the visit"});
  B.push({t:"checks",x:[{t:"Unlock gates, outbuildings and the attic hatch"},{t:"Turn on utilities and pilot lights"},{t:"Put away pets or plan for them"},{t:"Be reachable by phone"},{t:"Answer questions about the home. Leave price and neighborhood talk out of it."}]});
  B.push({t:"h2",x:"Dates"});B.push({t:"kv",x:[["Appraisal visit",sv.meta.inspect||"______________"],["Listing date","______________"],["Seller disclosure deadline (from the contract)","______________"]],cols:1});
  B.push({t:"h2",x:"Next conversation with the seller"});
  B.push({t:"checks",x:[{t:"Walk through the open items and who will fix each one"},{t:"Agree which papers the seller will find by what date"},{t:"Explain that the seller disclosure is a separate form completed with the broker or an attorney"},{t:"Send the packet through the lender or appraisal company channel when the appraisal is ordered"}]});
  B.push({t:"p",x:"Give the appraiser facts about the property. Do not select comparable sales, suggest adjustments or hint at a needed value. Notes: ______________________________________________"});
  B.push({t:"pb"});
  /* page 3: seller-disclosure-prep worksheet */
  B.push({t:"h1",x:"Notes for your seller disclosure conversation",sub:"A worksheet, not the legal form"});
  B.push({t:"box",x:"Your agent will give you the signed form that your purchase contract asks for. These notes help you answer it accurately. This worksheet is not a legal disclosure. In Utah, the seller's disclosure that goes with the purchase contract is a separate document that you complete with your managing broker or an attorney, and your agent will tell you which form applies to your sale."});
  const workPermit=sv.work.filter(w=>w.proof&&w.proof.permit).map(w=>(w.item||"Project")+(w.year&&w.year!=="?"?" "+w.year:"")+": "+(w.proof.permit==="y"?"permit"+(w.proof.permitNo?" "+w.proof.permitNo:""):w.proof.permit==="nr"?"permit not required":"no permit")).join("; ");
  const wq=sv.quick.water&&sv.quick.water.on?"You listed: water stains, mold or moisture"+(sv.quick.water.where?" ("+sv.quick.water.where+")":"")+", "+L("fixStatus",sv.quick.water.status).toLowerCase():"";
  const rows=[
   ["Permits for alterations and remodels",workPermit,"List any work done without a permit."],
   ["Culinary and irrigation water",[L("water",sv.site.water),sv.site.water==="irr"?"":""].filter(Boolean).join(", "),"Describe where your drinking and irrigation water come from."],
   ["Sewer or septic",L("sewer",sv.site.sewer),"Say which system serves the home and when it was last serviced."],
   ["Moisture and flood zone",[wq,has(sv.site.flood)?"Flood zone: "+(L("yn",sv.site.flood)||"Not sure"):""].filter(Boolean).join(". "),"Describe any water entering the basement or crawl space and what you did."],
   ["HOA or planned community",P.hoaAny==="y"?["Yes",P.hoaName].filter(Boolean).join(", "):L("yn",P.hoaAny),"List the dues, special assessments and where the HOA documents are."],
   ["Lead-based paint (homes built before 1978)",+P.year&&+P.year<1978?"Built in "+P.year:"",+P.year&&+P.year>=1978?"Not applicable if built in 1978 or later.":"Is the home built before 1978?"],
   ["Known environmental problems and code violations","","Describe anything you know of, or write none."],
   ["Leases and short-term rentals",sv.rental.any==="y"?sv.rental.rows.length+" unit(s) listed":L("yn",sv.rental.any),"List each lease and any short-term rental bookings."],
   ["Water rights or shares",sv.site.water==="irr"?"You said the property has irrigation water or shares":"","List the water rights or shares that go with the home."],
   ["Other known material information","","Describe anything else a buyer would want to know."]];
  B.push({t:"table",cols:[{h:"Topic",w:.25},{h:"What you already told us",w:.3},{h:"Your notes",w:.45}],rows:rows.map(r=>[r[0],r[1],r[2]+"\n\n"]),tall:true});
  B.push({t:"p",x:"This worksheet is not a legal disclosure. Ask your agent or attorney which form applies to your sale."});
  if(agentCopy){B.push({t:"box",x:"Agent only: confirm the current Utah Realtors disclosure form revision and the current Utah Real Estate Purchase Contract version with your managing broker before relying on this topic list. The tool's review could not confirm them."});B.push({t:"h2",x:"Agent notes"});B.push({t:"p",x:"\n\n\n\n"})}
  return{title:"Prep sheet",file:"Prep-Sheet-"+slug(P.addr)+".pdf",headL:agentName()+(CFG.brokerage?" | "+CFG.brokerage:""),headR:addrOf(),foot:"Prepared from the owner's own answers. Not an appraisal, inspection, legal advice or an opinion of value.",foot2:agentLine(),blocks:B}
}
function buyerModel(h){
  const B=[];
  if(!h){
    B.push({t:"h1",x:"Home walk-through checklist",sub:"Address: ______________________________   Date: ____________"});
    B.push({t:"p",x:"Mark each item Looks fine, Closer look, Problem or Can\u2019t tell. Skip anything you did not look at."});
    BUY_SECTIONS.forEach(s=>{B.push({t:"h2",x:s.t});B.push({t:"table",cols:[{h:"Item",w:.3},{h:"What to look for",w:.4},{h:"Fine / Closer look / Problem / Can\u2019t tell",w:.3}],rows:s.items.map(i=>[i[1],i[2],"[ ]   [ ]   [ ]   [ ]"])})});
    B.push({t:"h2",x:"Notes"});B.push({t:"p",x:"\n\n\n\n"});
    return{title:"Walk-through checklist",file:"Walkthrough-Checklist-blank.pdf",headL:agentName(),headR:"Walk-through checklist",foot:BUYER_FOOT,foot2:agentLine(),blocks:B}
  }
  const st=homeStats(h),qs=buyerQuestions(h);
  B.push({t:"h1",x:"Home walk-through summary",sub:h.addr+" | "+todayStr()});
  B.push({t:"kv",x:[["Looks fine",st.good],["Needs a closer look",st.watch],["Problem seen",st.repair],["Can\u2019t tell",st.unsure],["Not checked",st.none]],cols:5});
  const f=h.facts;B.push({t:"kv",x:[["Roof age",val(f.roofAge)],["Finished above ground",val(f.agFin)],["Finished basement",val(f.bgFin)],["Furnace or A/C age",val(f.hvacAge)],["Water heater age",val(f.whAge)],["Windows replaced",val(f.winYear)],["Kitchen updated",L("timeFrame",f.kitchenWhen)],["Baths updated",L("timeFrame",f.bathWhen)],["Solar",L("yn",f.solar)||val(f.solar)],["Guest house or ADU",L("yn",f.adu)||val(f.adu)]],cols:3});
  const tb=a=>({t:"table",cols:[{h:"Item",w:.3},{h:"Area",w:.25},{h:"Your note",w:.45}],rows:a.map(it=>[it.t,it.sec,(h.items[it.id]||{}).n||""])});
  B.push({t:"h2",x:"Problems to raise with the seller"});B.push(st.rl.length?tb(st.rl):{t:"p",x:"None marked."});
  B.push({t:"p",x:"The appraiser records known problems and says whether each one affects the home’s safety or soundness. Your lender decides what must be fixed, based on the loan and what the appraiser finds."});
  B.push({t:"h2",x:"Needs a closer look"});B.push(st.wl.length?tb(st.wl):{t:"p",x:"None marked."});B.push({t:"h2",x:"Could not tell"});B.push(st.ul.length?tb(st.ul):{t:"p",x:"None marked."});B.push({t:"p",x:"Ask the listing agent about these, or have them checked at the inspection."});
  B.push({t:"h2",x:"Questions for the seller"});B.push({t:"checks",x:qs.map(t=>({t}))});
  if(h.notes){B.push({t:"h2",x:"Your notes"});B.push({t:"p",x:h.notes})}
  return{title:"Walk-through summary",file:"Walkthrough-"+slug(h.addr)+".pdf",headL:agentName(),headR:h.addr,foot:BUYER_FOOT,foot2:agentLine(),blocks:B}
}
function compareModel(){
  const hs=S.buyer.homes,B=[];
  B.push({t:"h1",x:"Home comparison",sub:todayStr()});
  B.push({t:"table",cols:[{h:"Home",w:.16},{h:"Problems seen",w:.09},{h:"Closer look",w:.09},{h:"Can\u2019t tell",w:.08},{h:"Roof age",w:.09},{h:"Above ground sq ft",w:.12},{h:"Basement sq ft",w:.1},{h:"Kitchen",w:.13},{h:"Baths",w:.14}],rows:hs.map(h=>{const s=homeStats(h),f=h.facts;return[h.addr,s.repair,s.watch,s.unsure,val(f.roofAge),val(f.agFin),val(f.bgFin),L("timeFrame",f.kitchenWhen),L("timeFrame",f.bathWhen)]})});
  return{title:"Comparison",file:"Home-Comparison.pdf",land:true,headL:agentName(),headR:"Comparison",foot:BUYER_FOOT,foot2:agentLine(),blocks:B}
}
const MODELS={packet:()=>packetModel(),review:()=>reviewModel(false),buyer:()=>buyerModel(curHome()),blank:()=>buyerModel(null),compare:()=>compareModel()};

/* ---------- HTML renderer (preview and print) ---------- */
function docHtml(m){
  const rows=b=>b.rows.map(r=>!Array.isArray(r)?'<tr class="grp"><td colspan="'+b.cols.length+'">'+esc(r.g)+'</td></tr>':'<tr>'+r.map((c,i)=>'<td>'+esc(c==null||c===""?"":c).replace(/\n/g,"<br>")+'</td>').join("")+'</tr>').join("");
  let h='<article class="doc'+(m.land?" land":"")+'"><table class="shell"><thead><tr><td><div class="dh"><b>'+esc(m.headL)+'</b><span>'+esc(m.headR||"")+'</span></div>'+(m.hdrLine?'<div class="dl">'+esc(m.hdrLine)+'</div>':"")+'</td></tr></thead><tfoot><tr><td><div class="dfoot">'+esc(m.foot||"")+'<br><b>'+esc(m.foot2||"")+'</b></div></td></tr></tfoot><tbody><tr><td>';
  m.blocks.forEach(b=>{
    switch(b.t){
     case"line":break;
     case"h1":h+='<h1>'+esc(b.x)+'</h1>'+(b.sub?'<p class="dsub">'+esc(b.sub)+'</p>':"");break;
     case"h2":h+='<h2>'+esc(b.x)+'</h2>';break;
     case"h3":h+='<h3>'+esc(b.x)+'</h3>';break;
     case"p":h+='<p>'+esc(b.x).replace(/\n/g,"<br>")+'</p>';break;
     case"box":h+='<p class="dbox">'+esc(b.x)+'</p>';break;
     case"kv":h+='<dl class="kv c'+(b.cols||2)+'">'+b.x.map(p=>'<div><dt>'+esc(p[0])+'</dt><dd>'+esc(p[1]===""||p[1]==null?"-":p[1])+'</dd></div>').join("")+'</dl>';break;
     case"table":h+='<table class="dt"><thead><tr>'+b.cols.map(c=>'<th scope="col" style="width:'+Math.round(c.w*100)+'%">'+esc(c.h)+'</th>').join("")+'</tr></thead><tbody>'+rows(b)+'</tbody></table>';break;
     case"checks":h+='<ul class="dc">'+b.x.map(c=>'<li><span class="bx">'+(c.on?"✓":"")+'</span>'+esc(c.t)+'</li>').join("")+'</ul>';break;
     case"sig":h+='<div class="sig">'+b.x.map(t=>'<div><span></span>'+esc(t)+'</div>').join("")+'</div>';break;
     case"bar":h+='<div class="fbar">'+esc(b.x)+'</div>';break;
     case"sbar":h+='<div class="fsub">'+esc(b.x)+'</div>';break;
     case"note":h+='<p class="fnote">'+esc(b.x)+'</p>';break;
     case"fg":h+='<dl class="fg c'+(b.cols||2)+'">'+b.x.map(p=>'<div><dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+'</dd></div>').join("")+'</dl>';break;
     case"yn":h+='<ul class="fyn"><li class="fh"><b></b><span>Yes</span><span>No</span><i></i></li>'+b.x.map(it=>'<li><b>'+esc(it[0])+'</b><span class="bx">'+(it[1]==="y"?"\u2713":"")+'</span><span class="bx">'+(it[1]==="n"?"\u2713":"")+'</span><i>'+esc(it[2]||"")+'</i></li>').join("")+'</ul>';break;
     case"pb":h+='<div class="pbk"></div>';break;
    }
  });
  return h+'</td></tr></tbody></table></article>'
}
function showPreview(m){
  const o=$("#ov");o.innerHTML='<div class="ovbox" role="dialog" aria-modal="true" aria-label="Preview"><div class="ovbar"><strong>Preview before you send it</strong><span class="rowbtn"><button type="button" class="btn sec" data-act="ovPdf">Download PDF</button><button type="button" class="btn sec" data-act="ovPrint">Print</button><button type="button" class="btn pri" data-act="ovClose" id="ovX">Close</button></span></div><div class="ovbody">'+docHtml(m)+'</div></div>';
  o.hidden=false;S.ui.ovModel=m;S.ui.ovPrev=document.activeElement;$("#ovX").focus();document.documentElement.classList.add("apt-lock")
}
ACTIONS.ovClose=()=>{const o=$("#ov");o.hidden=true;o.innerHTML="";document.documentElement.classList.remove("apt-lock");if(S.ui.ovPrev&&S.ui.ovPrev.focus)S.ui.ovPrev.focus()};
ACTIONS.ovPdf=b=>{const m=S.ui.ovModel;if(m)deliver(m,b)};
ACTIONS.ovPrint=()=>{if(S.ui.ovModel)printModel(S.ui.ovModel)};
function printModel(m){
  let host=document.querySelector(".apt-print");if(!host){host=document.createElement("div");host.className="apt-print lrg-appraisal";document.body.appendChild(host)}
  host.innerHTML=docHtml(m);document.body.classList.add("apt-printing");
  const done=()=>{document.body.classList.remove("apt-printing");host.innerHTML="";window.removeEventListener("afterprint",done)};
  window.addEventListener("afterprint",done);
  setTimeout(()=>{try{window.print()}catch(e){done()}},60)
}

/* ---------- PDF renderer (jsPDF engine from the Nov 19 build, palette from the design tokens) ---------- */
function cl(s){return String(s==null?"":s).replace(/[‘’‛]/g,"'").replace(/[“”]/g,'"').replace(/[–—−]/g,"-").replace(/…/g,"...").replace(/ /g," ").replace(/✓/g,"x").replace(/[^\x09\x0A\x0D\x20-\x7E\xA1-\xFF]/g,"")}
const SUMMIT_BRAND={acc:[40,107,181],logo:""};
function pdfFromModel(m){
  const jsPDF=(window.jspdf&&window.jspdf.jsPDF)||window.jsPDF;if(!jsPDF)throw new Error("nopdf");
  const land=!!m.land,d=new jsPDF({unit:"pt",format:"letter",orientation:land?"landscape":"portrait",compress:true});
  const W=land?792:612,H=land?612:792,M=44,CW=W-2*M,TOP=m.hdrLine?88:74,BOT=H-66;
  const BR=m.brand||(m.fin?SUMMIT_BRAND:{acc:CFG.pdfAccent||[50,128,129],logo:CFG.pdfLogo||""});
  const C={ink:[22,25,31],mid:[74,80,91],line:[228,223,214],acc:BR.acc,shade:[246,243,238]};
  let y=TOP,first=true;const setC=c=>d.setTextColor(c[0],c[1],c[2]);
  function head(){d.setFillColor(...C.acc);d.rect(M,28,24,4,"F");d.setFont("helvetica","bold");d.setFontSize(9);setC(C.ink);d.text(cl(m.headL),M,46);d.setFont("helvetica","normal");setC(C.mid);if(BR.logo&&d.getNumberOfPages()===1){try{d.addImage(BR.logo,"PNG",W-M-62,12,62,43)}catch(e){}}else d.text(cl(m.headR||""),W-M,46,{align:"right"});d.setDrawColor(...C.line);d.setLineWidth(.6);d.line(M,54,W-M,54);
    if(m.hdrLine){d.setFont("helvetica","italic");d.setFontSize(7.5);setC(C.mid);d.text(d.splitTextToSize(cl(m.hdrLine),CW),M,65)}}
  function page(){if(!first)d.addPage();first=false;head();y=TOP}
  function ensure(h){if(y+h>BOT)page()}
  function lines(t,w,size,bold){d.setFont("helvetica",bold?"bold":"normal");d.setFontSize(size);return d.splitTextToSize(cl(t),w)}
  page();
  m.blocks.forEach(b=>{
    switch(b.t){
     case"line":break;
     case"bar":{ensure(96);y+=10;d.setFillColor(52,56,62);d.rect(M,y,CW,19,"F");d.setFillColor(...C.acc);d.rect(M,y,5,19,"F");d.setFont("helvetica","bold");d.setFontSize(10);d.setTextColor(255,255,255);d.text(cl(b.x),M+13,y+13);y+=27;break}
     case"sbar":{ensure(44);y+=6;d.setFont("helvetica","bold");d.setFontSize(9.5);setC(C.ink);d.text(cl(b.x),M,y+9);y+=13;d.setDrawColor(...C.ink);d.setLineWidth(.7);d.line(M,y,M+CW,y);y+=7;break}
     case"note":{const ls=lines(b.x,CW,8.5,false);for(const l of ls){ensure(12);d.setFont("helvetica","italic");d.setFontSize(8.5);setC(C.mid);d.text(l,M,y+8.5);y+=12}y+=4;break}
     case"fg":{const cols=b.cols||2,gap=18,cw=(CW-gap*(cols-1))/cols,lw=cols===1?CW*.34:cw*.46;for(let i=0;i<b.x.length;i+=cols){const row=b.x.slice(i,i+cols);const cells=row.map(pr=>({l:d.splitTextToSize(cl(pr[0]),lw-6),v:lines(pr[1],cw-lw,9,false)}));const n=Math.max.apply(null,cells.map(c=>Math.max(c.l.length,c.v.length)));const hh=n*12+5;ensure(hh);cells.forEach((c,j)=>{const x=M+j*(cw+gap);d.setFont("helvetica","bold");d.setFontSize(8.5);setC(C.ink);d.text(c.l,x,y+9);d.setFont("helvetica","normal");d.setFontSize(9);d.text(c.v,x+lw,y+9)});y+=hh}y+=4;break}
     case"yn":{ensure(16*b.x.length+16);const bx=M+CW*.56;d.setFont("helvetica","bold");d.setFontSize(7.5);setC(C.ink);d.text("Yes",bx-2,y+7);d.text("No",bx+26,y+7);y+=11;b.x.forEach(it=>{ensure(17);d.setFont("helvetica","bold");d.setFontSize(8.5);setC(C.ink);d.text(d.splitTextToSize(cl(it[0]),CW*.54-6),M,y+9);[["y",bx],["n",bx+28]].forEach(kx=>{const k=kx[0],x=kx[1];d.setDrawColor(...C.ink);d.setLineWidth(.8);d.rect(x,y+1,9,9);if(it[1]===k){d.setLineWidth(1.5);d.line(x+2,y+5.5,x+4,y+8.2);d.line(x+4,y+8.2,x+7.6,y+3)}});if(it[2]){d.setFont("helvetica","italic");d.setFontSize(8);setC(C.mid);d.text(cl(it[2]),bx+44,y+9)}y+=17});y+=4;break}
     case"keep":ensure(b.x);break;
     case"pb":page();break;
     case"h1":{if(m.form){ensure(70);d.setFont("helvetica","normal");d.setFontSize(24);setC(C.ink);const ls=d.splitTextToSize(cl(b.x),CW);d.text(ls,M,y+20);y+=ls.length*27+2;if(b.sub){d.setFont("helvetica","bold");d.setFontSize(10.5);setC(C.ink);const s2=d.splitTextToSize(cl(b.sub),CW);d.text(s2,M,y+10);y+=s2.length*14+4}y+=6;break}ensure(64);d.setFont("times","bold");d.setFontSize(22);setC(C.ink);const ls=d.splitTextToSize(cl(b.x),CW);d.text(ls,M,y+18);y+=ls.length*25+2;if(b.sub){d.setFont("helvetica","normal");d.setFontSize(10);setC(C.mid);const s=d.splitTextToSize(cl(b.sub),CW);d.text(s,M,y+10);y+=s.length*13+6}y+=8;break}
     case"h2":{ensure(80);y+=12;d.setFont("times","bold");d.setFontSize(14);setC(C.ink);d.text(cl(b.x),M,y);y+=7;d.setDrawColor(...C.acc);d.setLineWidth(1.6);d.line(M,y,M+26,y);y+=13;break}
     case"h3":{ensure(40);d.setFont("helvetica","bold");d.setFontSize(10);setC(C.ink);d.text(cl(b.x),M,y+10);y+=18;break}
     case"p":{const ls=lines(b.x,CW,9.5,false),lh=13.5;for(const l of ls){ensure(lh);d.setFont("helvetica","normal");d.setFontSize(9.5);setC(C.mid);d.text(l,M,y+9.5);y+=lh}y+=5;break}
     case"box":{const ls=lines(b.x,CW-24,9,false),h=ls.length*12.5+18;ensure(h+4);d.setFillColor(...C.shade);d.roundedRect(M,y,CW,h,4,4,"F");d.setFont("helvetica","normal");d.setFontSize(9);setC(C.ink);d.text(ls,M+12,y+15);y+=h+8;break}
     case"kv":{const cols=b.cols||2,gap=16,cw=(CW-gap*(cols-1))/cols;for(let i=0;i<b.x.length;i+=cols){const row=b.x.slice(i,i+cols);const cells=row.map(pr=>({l:cl(pr[0]),v:lines(pr[1]===""||pr[1]==null?"-":pr[1],cw,9.5,true)}));const hh=Math.max.apply(null,cells.map(c=>c.v.length))*13+17;ensure(hh);cells.forEach((c,j)=>{const x=M+j*(cw+gap);d.setFont("helvetica","normal");d.setFontSize(7.5);setC(C.mid);d.text(d.splitTextToSize(c.l,cw),x,y+8);d.setFont("helvetica","bold");d.setFontSize(9.5);setC(C.ink);d.text(c.v,x,y+21)});y+=hh}y+=4;break}
     case"table":{const pad=5,fs=8.5,lh=11.5,ws=b.cols.map(c=>c.w*CW);
       const hdr=()=>{const hl=b.cols.map((c,i)=>lines(c.h,ws[i]-pad*2,8,true));const hh=Math.max.apply(null,hl.map(a=>a.length))*10+10;ensure(hh+14);d.setFillColor(...C.shade);d.rect(M,y,CW,hh,"F");d.setFont("helvetica","bold");d.setFontSize(8);setC(C.mid);let x=M;hl.forEach((a,i)=>{d.text(a,x+pad,y+12);x+=ws[i]});y+=hh};
       ensure(64);hdr();
       b.rows.forEach(r=>{if(!Array.isArray(r)){if(y+30>BOT){page();hdr()}d.setFillColor(150,150,150);d.rect(M,y,CW,14,"F");d.setFont("helvetica","bold");d.setFontSize(8);d.setTextColor(255,255,255);d.text(cl(r.g),M+pad,y+10);y+=14;return}const cells=r.map((t,i)=>lines(t===""||t==null?"-":t,ws[i]-pad*2,fs,i===0&&!b.plain));const h=Math.max.apply(null,cells.map(c=>c.length))*lh+pad*2+(b.tall?30:0);if(y+h>BOT){page();hdr()}let x=M;cells.forEach((c,i)=>{d.setFont("helvetica",i===0&&!b.plain?"bold":"normal");d.setFontSize(fs);setC(C.ink);d.text(c,x+pad,y+pad+fs);x+=ws[i]});y+=h;d.setDrawColor(...C.line);d.setLineWidth(.5);d.line(M,y,M+CW,y)});y+=10;break}
     case"checks":{b.x.forEach(it=>{const ls=lines(it.t,CW-22,9.5,false),h=Math.max(17,ls.length*13+5);ensure(h);d.setDrawColor(...C.ink);d.setLineWidth(.8);d.rect(M,y+1,9,9);if(it.on){d.setLineWidth(1.4);d.line(M+2,y+5.5,M+4,y+8.2);d.line(M+4,y+8.2,M+7.6,y+3)}d.setFont("helvetica","normal");d.setFontSize(9.5);setC(C.ink);d.text(ls,M+18,y+9);y+=h});y+=6;break}
     case"sig":{ensure(60);y+=24;b.x.forEach((t,i)=>{const w=i===0?CW*.4:(i===1?CW*.35:CW*.2),x=M+(i===0?0:i===1?CW*.43:CW*.8);d.setDrawColor(...C.ink);d.setLineWidth(.6);d.line(x,y,x+w,y);d.setFont("helvetica","normal");d.setFontSize(7.5);setC(C.mid);d.text(d.splitTextToSize(cl(t),w),x,y+10)});y+=30;break}
    }
  });
  const n=d.getNumberOfPages();
  for(let i=1;i<=n;i++){d.setPage(i);d.setDrawColor(...C.line);d.setLineWidth(.6);d.line(M,H-54,W-M,H-54);d.setFont("helvetica","normal");d.setFontSize(7);setC(C.mid);const fl=d.splitTextToSize(cl(m.foot||""),CW-80);d.text(fl,M,H-44);d.text("Page "+i+" of "+n,W-M,H-44,{align:"right"});d.setFont("helvetica","bold");d.text(d.splitTextToSize(cl(m.foot2||""),CW),M,H-44+fl.length*8.5+2)}
  return d
}
let DL=null;
(async()=>{try{if(window.claude&&typeof window.claude.use==="function")DL=await window.claude.use("downloads")}catch(e){DL=null}})();
async function deliver(m,btn,share){
  busy(btn,true);
  try{
    await new Promise(r=>setTimeout(r,30));
    if(!(window.jspdf||window.jsPDF)&&window.__aptLoadPdf)await window.__aptLoadPdf();
    const blob=pdfFromModel(m).output("blob");
    if(share){const file=new File([blob],m.file,{type:"application/pdf"});await navigator.share({files:[file],title:m.title});return}
    if(DL){try{await DL.save({filename:m.file,data:blob});toast("Saved "+m.file);return}catch(err){if(err&&err.code==="declined")return}}
    dlBlob(blob,m.file);toast("Downloading "+m.file)
  }catch(err){if(err&&err.name==="AbortError")return;toast(err&&err.message==="nopdf"?"The PDF tool is not loaded here. Use Print and choose Save as PDF.":"Could not make the PDF. Try Print and choose Save as PDF.")}
  finally{busy(btn,false)}
}
ACTIONS.out=(b,d)=>{const m=MODELS[d.doc]();if(d.how==="preview")showPreview(m);else if(d.how==="print")printModel(m);else if(d.how==="share")deliver(m,b,true);else deliver(m,b)};



/* ================= EMAIL DELIVERY (Resend through the mailer Worker) ================= */
const MAIL_CONSENT_VERSION="2026-12-01-m1";
const mailOn=()=>!!CFG.mailEndpoint||!!CFG.demo;
const packetMailOn=()=>CFG.demo||(!!CFG.mailEndpoint&&!!CFG.agentKey);
let _wake=0;function wakeMailer(){if(_wake||!CFG.mailEndpoint||CFG.demo)return;_wake=1;try{fetch(CFG.mailEndpoint.replace(/\/+$/,"")+"/health",{mode:"no-cors",credentials:"omit",referrerPolicy:"no-referrer"}).catch(()=>{})}catch(e){}}
const rid=()=>Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
async function ensurePdf(){if(!(window.jspdf||window.jsPDF)&&window.__aptLoadPdf)await window.__aptLoadPdf()}
function pdfB64(m){return pdfFromModel(m).output("datauristring").split(",")[1]}
function demoMsg(p){
  const ppl=lenderPeople(),addr="noreply@mail.summithomeloans.com",today=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}),offs=ppl.map(x=>x.email);
  if(p.type==="financing"){
    const has=!!p.email,first=p.firstName||"there",nm=((p.firstName||"")+" "+(p.lastName||"")).trim();
    return{from:"Summit Home Loans <"+addr+">",to:has?[p.email]:offs,cc:has?offs:[],bcc:[],reply:offs,subject:has?"Your financing request, "+today:"New financing request from "+nm,
      body:[has?"Hi "+first+",":nm+" sent a financing request"+(hasAgent()?" from "+agentName()+"'s appraisal page":"")+".",has?"Thank you for asking about your financing options. "+joinNames(ppl.map(x=>x.name))+" at "+lenderOf().company+" have your request and will contact you as requested.":"The details are below and in the attached PDF.",(p.goalLabel?"Planning: "+p.goalLabel:""),(p.timeLabel?"Thinking of moving: "+p.timeLabel:""),ppl.map(x=>x.name+", "+(x.title||"")+" | NMLS #"+x.nmls+" | "+x.phone).join("\n"),lenderOf().company+", NMLS #"+lenderOf().companyNmls+". This is not a loan application or a commitment to lend. Terms and approval depend on your situation. Equal Housing Opportunity."].filter(Boolean)}
  }
  const first=(p.clientName||"").split(" ")[0]||"there",ag=agentName(),fromName=ag+(CFG.brokerage?" | "+CFG.brokerage:"");
  return{from:fromName+" <"+addr+">",to:[p.clientEmail],cc:CFG.email?[CFG.email]:[],bcc:[ppl[0]?ppl[0].email:""].filter(Boolean),reply:CFG.email?[CFG.email]:[],subject:"Your appraisal packet from "+ag,
    body:["Hi "+first+",","Your packet is attached as a PDF. It holds the facts you entered about your home and a list of supporting documents you may want to provide.","What to do next\n1. Read the packet and update information that\u2019s not correct.\n2. Locate the suggested supporting documents if possible.\n3. Send a copy of the packet to your lender when the appraisal is ordered.","Please contact me and my team with any questions.",[ag,CFG.brokerage,[CFG.phone?fmtPhone(CFG.phone):"",CFG.email||""].filter(Boolean).join(" | ")].filter(Boolean).join("\n"),"The attached PDF reports information you entered, shared through your agent. It has not been independently verified. It is not an appraisal, inspection, legal advice or an opinion of value, and it is not meant to influence an appraiser\u2019s independent opinion of value. All information should be independently verified."]}
}
function showDemoEmail(p){
  const m=demoMsg(p),old=document.getElementById("aptDemoMail");if(old)old.remove();
  let url="";try{const bin=atob(p.pdf),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);url=URL.createObjectURL(new Blob([u],{type:"application/pdf"}))}catch(e){}
  const row=(k,v)=>v&&v.length?'<tr><td style="padding:3px 12px 3px 0;color:#5b6770;white-space:nowrap;vertical-align:top">'+k+'</td><td style="padding:3px 0;word-break:break-word">'+esc(Array.isArray(v)?v.join(", "):v)+'</td></tr>':"";
  const d=document.createElement("div");d.id="aptDemoMail";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","Demo email preview");
  d.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(11,17,20,.72);overflow:auto;padding:16px;font:15px/1.5 Arial,Helvetica,sans-serif;color:#0B1114";
  d.innerHTML='<div style="max-width:640px;margin:0 auto;background:#fff;border-radius:10px;overflow:hidden">'+
   '<div style="background:#B3261E;color:#fff;padding:10px 16px;font-weight:700">DEMO: nothing was sent. This is the email this step would send.</div>'+
   '<div style="padding:16px 18px"><table style="border-collapse:collapse;font-size:14px;width:100%">'+row("From",m.from)+row("To",m.to)+row("Cc",m.cc)+row("Bcc (hidden from the client)",m.bcc)+row("Reply-to",m.reply)+row("Subject",m.subject)+'</table>'+
   '<hr style="border:0;border-top:1px solid #dde3e6;margin:12px 0">'+m.body.map(x=>'<p style="margin:0 0 12px;white-space:pre-line">'+esc(x)+'</p>').join("")+
   '<div style="border:1px solid #dde3e6;border-radius:8px;padding:10px 12px;margin-top:6px;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span>Attachment: <strong>'+esc(p.filename||"packet.pdf")+'</strong></span>'+(url?'<a href="'+url+'" target="_blank" rel="noopener" style="color:#fff;background:#13304B;padding:9px 16px;border-radius:6px;text-decoration:none;font-weight:600">Open the PDF</a>':"")+'</div>'+
   '<p style="margin:12px 0 0;font-size:13px;color:#5b6770">The real email uses a designed layout with the same words, plus the sender\u2019s logo.</p>'+
   '<div style="margin-top:14px"><button type="button" id="aptDemoClose" style="font:600 15px Arial;background:#0B1114;color:#fff;border:0;border-radius:6px;padding:12px 20px;cursor:pointer">Back to the tool</button></div></div></div>';
  document.body.appendChild(d);const cl=d.querySelector("#aptDemoClose"),close=()=>{d.remove();document.removeEventListener("keydown",esk)},esk=e=>{if(e.key==="Escape")close()};cl.addEventListener("click",close);document.addEventListener("keydown",esk);cl.focus()
}
const APT_T0=Date.now();
async function postMail(payload){
  payload.elapsed=Date.now()-APT_T0;payload.hp=(document.querySelector(".apt-hp")||{}).value||"";
  if(CFG.demo){await new Promise(r=>setTimeout(r,600));showDemoEmail(payload);return true}
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),60000);
  try{const r=await fetch(CFG.mailEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:ctl.signal,credentials:"omit",referrerPolicy:"no-referrer"});return r.ok}
  finally{clearTimeout(t)}
}
function finModel(f,lead){
  const ln=lenderOf(),ppl=lenderPeople(),when=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
  const nm=(lead.firstName+" "+lead.lastName).trim(),who=joinNames(ppl.map(p=>p.name));
  const B=[{t:"h1",x:"Your financing request",sub:"Sent "+when},
   {t:"kv",cols:2,x:[["Name",nm],["Planning",L("goal",f.goal)||"Not given"],["Phone",lead.phone||"Not given"],["Thinking of moving",L("finTime",f.time)||"Not given"],["Email",lead.email||"Not given"]]},
   {t:"h2",x:"Who will contact you"},
   {t:"table",cols:[{h:"Name",w:.18},{h:"Title",w:.25},{h:"NMLS",w:.1},{h:"Phone",w:.15},{h:"Email",w:.32}],rows:ppl.map(p=>[p.name,p.title||"","#"+p.nmls,p.phone,p.email])},
   {t:"h2",x:"What happens next"},
   {t:"p",x:who+" will contact you by phone, text or email, as you agreed. A financing check is not a loan application, and you do not have to use any lender."},
   {t:"box",x:"Not a commitment to lend. Terms and approval depend on your situation. Equal Housing Opportunity. "+ln.company+", NMLS #"+ln.companyNmls+"."}];
  return{title:"Financing request",file:"Summit-Financing-Request-"+slug(nm||"client")+"-"+isoDate()+".pdf",headL:ln.company,headR:"Financing request",fin:true,foot:ln.company+", NMLS #"+ln.companyNmls+". "+ppl.map(p=>p.name+", NMLS #"+p.nmls).join(". ")+".",foot2:ln.address||"",blocks:B}
}
function mailPacketHtml(){
  if(!packetMailOn())return "";
  const mp=S.ui.mp||(S.ui.mp={}),ag=agentName(),first=lenderPeople()[0];
  if(mp.sent)return '<div class="callout ok" role="status">'+esc(mp.sent)+'</div>';
  return '<form id="mpForm" class="mailform" novalidate>'+'<div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Website<input type="text" class="apt-hp" tabindex="-1" autocomplete="off"></label></div>'+'<p>'+esc(hasAgent()?ag+" gives it to the appraiser.":"Your agent gives it to the appraiser.")+' Add your name and email. The packet goes to '+esc(hasAgent()?ag:"your agent")+', and you get a copy.</p>'+
   grid(fld("ui.mp.name","Your name",{am:"name",max:60,ek:"next"}),fld("ui.mp.email","Your email",{t:"email",am:"email"}))+
   '<div class="soft" id="mpErr" role="alert"></div>'+
   '<div class="rowbtn"><button type="submit" class="btn pri" id="mpGo">Send to my agent</button></div>'+
   '<p class="small">What is sent: your name, your email address and the packet. Where it goes is in the <button type="button" class="lnk" data-go="privacy">privacy policy</button>.</p></form>'
}
async function submitMp(ev){
  ev.preventDefault();const mp=S.ui.mp||(S.ui.mp={}),err=$("#mpErr"),btn=$("#mpGo"),em=(mp.email||"").trim();
  const miss=[];if(!(mp.name||"").trim())miss.push("your name");if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))miss.push("an email address that looks like name@example.com");
  if(miss.length){err.textContent="Please add "+miss.join(", ")+".";return}
  err.textContent="";busy(btn,true);btn.textContent="Sending";
  try{
    await ensurePdf();const m=MODELS.packet();mp.rid=mp.rid||rid();
    const ok=await postMail({type:"appraisal",clientName:mp.name.trim(),clientEmail:em,agentKey:CFG.agentKey,pdf:pdfB64(m),filename:m.file,consent:{contact:true,wordingVersion:MAIL_CONSENT_VERSION,at:new Date().toISOString()},requestId:mp.rid});
    if(!ok)throw new Error("send");
    mp.sent="Sent. "+(hasAgent()?agentName():"Your agent")+" has the packet, and a copy is on its way to "+em+".";renderSeller(true);announce("Packet sent")
  }catch(e){err.textContent="The email did not go through. Download the PDF above, or try again.";busy(btn,false);btn.textContent="Send to my agent"}
}

/* ================= PRIVACY POLICY ================= */
const PRIVACY_UPDATED="December 1, 2026";
function renderPrivacy(){
  const ag=hasAgent()?agentName():"your agent",co=CFG.brokerage||"",ln=lenderOf(),ppl=lenderPeople(),who=joinNames(ppl.map(p=>p.name));
  const contactAg=(CFG.email||CFG.phone)?[CFG.phone?fmtPhone(CFG.phone):"",CFG.email||""].filter(Boolean).join(" or "):"";
  const li=a=>'<ul class="plain">'+a.map(x=>'<li>'+x+'</li>').join("")+'</ul>';
  $("#v-privacy").innerHTML='<div class="stepbody solo prose"><h1 id="pvH" tabindex="-1">Privacy policy</h1><p class="small">Last updated '+PRIVACY_UPDATED+'</p>'+
  '<p>This tool is offered by '+esc(ag)+(co?' of '+esc(co):"")+'. The financing step is offered by '+esc(ln.company)+' (NMLS #'+esc(ln.companyNmls)+'). This page explains what happens to the information you enter.</p>'+
  '<h2>What stays on your device</h2><p>Your answers to the seller questions and the buyer checklist are saved in your browser on this device, so you can come back to them. We do not receive them. Clearing your browser data, or using Clear my answers, deletes them.</p>'+
  '<h2>What we receive, and only when you send it</h2>'+li([
    '<strong>A financing request.</strong> Your first and last name, email, phone, what you are planning, when you are thinking of moving, and a record of when you agreed to be contacted and which wording you agreed to. It goes to '+esc(who)+' at '+esc(ln.company)+'. A PDF copy goes to you and to them.',
    '<strong>An appraisal packet by email.</strong> Your name, your email address, and the packet, which holds the home details you chose to include. It goes to '+esc(ag)+' and to you. When you press Send, a copy also goes to '+esc(ppl[0].name)+' at '+esc(ln.company)+', who provides this tool. That copy is how '+esc(ln.company)+' can answer questions about it, and it is not a financing request.'])+
  '<h2>How we use it</h2>'+li([
    'Reply to your request, and contact you by phone, text or email about financing if you asked us to.',
    'Send you and the people named above your PDF.',
    'Keep a record that you agreed to be contacted.'])+
  '<p>We do not sell your information, and we do not use it for advertising.</p>'+
  '<h2>Who handles it for us</h2><p>Your message passes through a relay service on Cloudflare and goes out through Resend, an email delivery service. They handle it to deliver it. Once '+esc(ln.company)+' has your information, its own privacy notice also applies: [Summit Home Loans privacy notice link].</p>'+
  '<h2>How long we keep it</h2><p>[Summit Home Loans to confirm how long it keeps financing requests.] ['+esc(ag)+' to confirm how long appraisal packet emails are kept.]</p>'+
  '<h2>Cookies and tracking</h2><p>This tool does not use advertising cookies, analytics or tracking pixels. It uses your browser’s local storage to save your answers on your device. The website that shows this tool may use its own cookies or analytics, and its own policy covers those.</p>'+
  '<h2>Your choices</h2><p>You can ask to see, correct or delete what you sent, or tell us to stop calling or texting you. For financing requests, contact '+esc(ppl[0].name)+' at '+esc(ppl[0].phone)+' or '+esc(ppl[0].email)+'. For appraisal packets, contact '+esc(ag)+(contactAg?' at '+esc(contactAg):"")+'.</p>'+
  '<h2>Children</h2><p>This tool is for adults. It is not meant for anyone under 18.</p>'+
  '<h2>Security</h2><p>The relay is set up to accept requests from this tool’s website, and email travels over encrypted connections when the receiving mail service supports them. No system is perfectly secure, so send only what you are comfortable sharing.</p>'+
  '<h2>Changes</h2><p>If this policy changes, the date at the top changes with it.</p>'+
  '<div class="rowbtn"><button type="button" class="btn sec" data-act="privBack">Back</button></div></div>';
}
ACTIONS.privBack=()=>show(S.ui.prevView&&S.ui.prevView!=="privacy"?S.ui.prevView:"home");

/* ================= 6. GET FINANCING INFO: lender card, consented form, lead delivery ================= */
/* This is the only place a lender is named. The name, company and numbers come from CFG.lender. */
S.ui.fin={};
function lenderOf(){return CFG.lender}
function summaryText(){
  const sv=S.seller,probs=problemList();
  return ["Home: "+(addrOf()||"not given"),"Year built: "+(val(sv.prop.year)||"not given"),"Finished above ground: "+(val(sv.sqft.ag_fin)||"not given")+" sq ft","Kitchens: "+sv.kitchens.length+", bathrooms: "+sv.baths.length,
   "Problems listed: "+(probs.length?probs.map(p=>p.item+" ("+statusText(p)+")").join("; "):"none"),
   "Projects: "+(sv.work.length?sv.work.map(w=>(w.item||"Project")+" "+(w.year||"")+(sh2(w))).join("; "):"none")].join("\n")
}
const sh2=w=>S.seller.share.costs&&w.cost?" ($"+commas(String(w.cost))+")":"";
function renderFin(keep){
  const ln=lenderOf(),f=S.ui.fin,m=S.seller.meta,P=S.seller.prop;
  if(f.first===undefined&&m.cname){const parts=m.cname.trim().split(/\s+/);f.first=parts.shift();f.last=parts.join(" ")}
  if(f.phone===undefined&&m.cphone)f.phone=m.cphone;if(f.email===undefined&&m.cemail)f.email=m.cemail;
  const agent=agentName();
  const ppl=lenderPeople(),who=joinNames(ppl.map(p=>p.name));
  const consent="I agree that "+who+" at "+ln.company+" may contact me by phone, text or email about financing. I understand this is not a loan application, and I do not have to use any lender.";
  let h='<div class="stepbody"><h2 id="fH" tabindex="-1">Get financing info</h2>';
  if(f.sent){
    h+='<div class="callout ok" role="status"><strong>Thanks'+(f.first?", "+esc(f.first):"")+'.</strong> '+esc(f.sent)+'</div>'+(f.fallback?fallbackBlock():"")+'<div class="rowbtn"><button type="button" class="btn sec" data-act="finAgain">Send another</button></div></div>';
    $("#v-fin").innerHTML=h;return}
  h+='<section class="financing-section" aria-labelledby="finT"><div class="lcard team"><div class="lco"><span class="lname" id="finT">'+esc(ln.company)+'</span><span class="lsub">NMLS #'+esc(ln.companyNmls)+'</span></div><div class="lppl">'+ppl.map(p=>'<div class="lp"><span class="lpn">'+esc(p.name)+'</span>'+(p.title?'<span class="lpt">'+esc(p.title)+'</span>':'')+'<span class="lsub">NMLS #'+esc(p.nmls)+'</span><a href="tel:'+esc(String(p.phone).replace(/[^\d+]/g,""))+'">'+esc(p.phone)+'</a><a href="mailto:'+esc(p.email)+'">'+esc(p.email)+'</a></div>').join("")+'</div></div>'+
    '<p class="why">If you’re planning to buy or refinance, provide this information for a quick financing check. It is optional, and the rest of this tool works without it.</p>'+
    '<form id="finForm" novalidate>'+'<div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Website<input type="text" class="apt-hp" tabindex="-1" autocomplete="off"></label></div>'+''+grid(
      fld("ui.fin.first","First name",{am:"given-name",max:30,ek:"next"}),fld("ui.fin.last","Last name",{am:"family-name",max:40,ek:"next"}),
      fld("ui.fin.email","Email",{t:"email",am:"email"}),fld("ui.fin.phone","Phone",{t:"tel",am:"tel"}),
      fld("ui.fin.goal","What are you planning?",{t:"sel",opts:"goal",nosure:false}),fld("ui.fin.time","When are you thinking of moving?",{t:"sel",opts:"finTime",nosure:false}))+
    '<label class="chip wide chk"><input type="checkbox" id="finConsent" data-p="ui.fin.consent"'+(f.consent?" checked":"")+'><span>'+esc(consent)+'</span></label>'+
    '<div class="soft" id="finErr" role="alert"></div>'+
    '<div class="rowbtn"><button type="submit" class="btn pri" id="finGo">Send my request</button></div>'+
    '<p class="small">What is sent: your name, email, phone and what you picked above, to '+esc(who)+' at '+esc(ln.company)+' only. Your home details stay on this device. <button type="button" class="lnk" data-go="privacy">Privacy policy</button></p></form>'+
    '<p class="small eho">Equal Housing Opportunity. '+esc(ln.company)+', NMLS #'+esc(ln.companyNmls)+'. '+ppl.map(p=>esc(p.name)+', NMLS #'+esc(p.nmls)).join('. ')+'. This is not a commitment to lend. Terms and approval depend on your situation.</p></section></div>';
  $("#v-fin").innerHTML=h;
  if(!keep){const e=$("#fH");if(e)e.focus({preventScroll:true});window.scrollTo(0,rootTop())}
}
ACTIONS.finAgain=()=>{S.ui.fin={};renderFin()};
function buildLead(){
  const f=S.ui.fin,sv=S.seller,ln=lenderOf();
  const types=[];const goal=f.goal;
  if(goal==="buy"){types.push(2);if(sv.prop.reason==="sale")types.push(1)}else if(goal==="sell")types.push(1);else if(goal==="refi")types.push(8);else types.push(S.buyer.homes.length&&!sv.prop.addr?2:8);
  const names={1:"seller",2:"buyer",8:"homeowner"};
  const cut=(s,n)=>String(s||"").slice(0,n);
  const tags=["appraisal-prep"].concat(types.map(t=>names[t]),["financing-requested","consent-contact"],hasAgent()?["agent-"+slug(CFG.agentName||CFG.brokerage)]:[]).map(t=>cut(t,64));
  const at=new Date().toISOString();
  const lead={v:1,source:"Appraisal Prep tool",agentKey:CFG.agentKey||"",
    firstName:cut(f.first,30),lastName:cut(f.last,40),email:(f.email||"").trim(),phone:(f.phone||"").trim(),
    leadTypes:types,tags,
    note:"Appraisal Prep tool. Plans: "+(L("goal",goal)||"not given")+". Timeframe: "+(L("finTime",f.time)||"not given")+". Consent recorded "+at+" (wording "+CONSENT_VERSION+")."};
  if(f.addr&&sv.prop.addr){lead.address={street:cut(sv.prop.addr,100),city:cut(sv.prop.city,60),state:cut(sv.prop.state,2),zip:cut(sv.prop.zip,10)}}
  lead.consent={contact:true,wordingVersion:CONSENT_VERSION,at,lender:ln.company,loanOfficers:lenderPeople().map(p=>p.name)};
  return lead
}
function leadMail(lead){
  const body=["New request from the Appraisal Prep tool","","Name: "+lead.firstName+" "+lead.lastName,"Email: "+lead.email,"Phone: "+lead.phone,"Plans: "+(L("goal",S.ui.fin.goal)||"not given"),"Timeframe: "+(L("finTime",S.ui.fin.time)||"not given")].concat(lead.address?["Home: "+[lead.address.street,lead.address.city,lead.address.state,lead.address.zip].filter(Boolean).join(", ")]:[],["","Consent: "+lead.consent.at+", wording "+CONSENT_VERSION],lead.agentCopy?["","Home details the sender chose to share:",lead.agentCopy]:[]).join("\n");
  return body
}
function fallbackBlock(){const to=finTo(),f=S.ui.fin;return '<div class="callout"><p>'+(to?'If your email app did not open, <a href="mailto:'+esc(to)+'?subject='+encodeURIComponent("Financing request")+'&body='+encodeURIComponent(f.mailBody||"")+'">tap here</a>.':'This page has no agent email set, so nothing was sent. Copy the text below and send it yourself.')+'</p><textarea readonly rows="6" id="mailTxt">'+esc(f.mailBody||"")+'</textarea><button type="button" class="btn sec" data-act="copyMail">Copy the text</button></div>'}
ACTIONS.copyMail=()=>{const t=$("#mailTxt");if(!t)return;t.select();try{navigator.clipboard.writeText(t.value);toast("Copied")}catch(e){document.execCommand&&document.execCommand("copy");toast("Copied")}};
async function submitFin(ev){
  ev.preventDefault();const f=S.ui.fin,err=$("#finErr"),btn=$("#finGo");
  const miss=[];if(!(f.first||"").trim())miss.push("your first name");if(!(f.email||"").trim()&&!(f.phone||"").trim())miss.push("an email or phone number");
  if((f.email||"").trim()&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()))miss.push("an email address that looks like name@example.com");
  if(!f.goal)miss.push("what you are planning");
  if(!f.consent)miss.push("a tick in the box that lets us contact you");
  if(miss.length){err.textContent="Please add "+miss.join(", ")+".";const first=!(f.first||"").trim()?"f_ui_fin_first":(!f.consent?"finConsent":null);if(first){const e=document.getElementById(first);if(e)e.focus()}return}
  err.textContent="";const lead=buildLead();busy(btn,true);btn.textContent="Sending";
  if(mailOn()){
    try{
      await ensurePdf();const fm=finModel(f,lead);f.rid=f.rid||rid();
      const ok=await postMail({type:"financing",firstName:lead.firstName,lastName:lead.lastName,email:lead.email,phone:lead.phone,goalLabel:L("goal",f.goal),timeLabel:L("finTime",f.time),agentKey:CFG.agentKey,pdf:pdfB64(fm),filename:fm.file,consent:lead.consent,requestId:f.rid});
      if(!ok)throw new Error("send");
      if(CFG.leadEndpoint){fetch(CFG.leadEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(lead),credentials:"omit",referrerPolicy:"no-referrer"}).catch(()=>{})}
      f.sent=lead.email?"Your request was sent. A copy is on its way to your email.":"Your request was sent.";f.fallback=false;renderFin();announce("Request sent");return
    }catch(e){/* fall through to the older routes below */}
  }
  if(CFG.leadEndpoint){
    try{
      const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),10000);
      const r=await fetch(CFG.leadEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(lead),signal:ctl.signal,credentials:"omit",referrerPolicy:"no-referrer"});clearTimeout(t);
      if(!r.ok)throw new Error("bad");
      f.sent="Your request was sent. Someone will reach out about your financing question.";f.fallback=false;renderFin();announce("Request sent");return
    }catch(e){
      f.mailBody=leadMail(lead);f.sent="We could not reach the server, so nothing has been sent yet. Use the email option below.";f.fallback=true;
      if(finTo()){openMail(finTo(),"Financing request",f.mailBody)}renderFin();return}
  }
  f.mailBody=leadMail(lead);
  if(finTo()){openMail(finTo(),"Financing request",f.mailBody);f.sent="Your email app should open with your request ready to send. Press send there to finish.";f.fallback=true}
  else{f.sent="Nothing was sent, because this page has no lender email set.";f.fallback=true}
  renderFin()
}

/* ================= 8. FIELD MAP (generated from the fields the tool renders) ================= */
const CRM_MAP={
 "ui.fin.first":["yes","native: firstName (trimmed to 30 characters)"],"ui.fin.last":["yes","native: lastName"],
 "ui.fin.email":["yes","native: emails[0]"],"ui.fin.phone":["yes","native: phones[0]"],
 "ui.fin.goal":["yes (minimal)","native: leadTypes (Seller 1, Buyer 2, Homeowner 8) and tags"],
 "ui.fin.time":["yes (minimal)","note content. Native buyingTimeFrame or sellingTimeFrame once Lofty's allowed values are confirmed"],
 "ui.mp.name":["no","emailed with the packet only"],"ui.mp.email":["no","emailed with the packet only"],
 "ui.fin.consent":["required","tag consent-contact plus consent record (wording version, timestamp) in the note"],
 "seller.prop.addr":["no","stays on the device"],"seller.prop.city":["no","stays on the device"],
 "seller.prop.state":["no","stays on the device"],"seller.prop.zip":["no","stays on the device"]
};
const OUT_MAP=[[/^seller\.(meta\.access|meta\.order|meta\.appraiser|meta\.inspect)/,"Appraiser packet (cover or access)"],[/^seller\.docs/,"Packet index, checklist"],[/^seller\.(quick|issues)/,"Packet, prep sheet"],[/^seller\.work/,"Packet, review sheet"],[/^seller\.prop\.(hoa|special)/,"Packet, disclosure worksheet"],[/^seller\.site/,"Packet, disclosure worksheet"],[/^seller\./,"Packet"],[/^buyer\./,"Buyer walkthrough report"],[/^ui\.af/,"Link and settings only"],[/^ui\.fin/,"Financing request only"]];
function FIELD_MAP(){
  const out=[];
  Object.keys(REG).sort().forEach(k=>{const r=REG[k],c=CRM_MAP[k];
    out.push({key:k,label:r.label,step:r.step,input:r.t,options:r.opts,sendToCrm:c?c[0]:"no (stays on device; PDF only if the owner shares it)",loftyTarget:c?c[1]:"none",appearsIn:(OUT_MAP.find(m=>m[0].test(k))||[0,""])[1]})});
  [["ui.fin.addr","Include the address of my home"],["ui.fin.agentCopy","Also send my agent a copy of the home details"],["ui.fin.consent","Consent to be contacted (not pre-checked)"]].forEach(a=>{const c=CRM_MAP[a[0]];out.push({key:a[0],label:a[1],step:"Get financing info",input:"checkbox",options:null,sendToCrm:c[0],loftyTarget:c[1],appearsIn:"Financing request only"})});
  [["cfg.agentName","Agent name","URL agent or an or a"],["cfg.brokerage","Brokerage","URL brokerage or br or b"],["cfg.phone","Agent phone","URL phone or ph or p"],["cfg.email","Agent email","URL email or em or e"],["cfg.license","License number","URL license or lc"],["cfg.website","Website","URL site or wb"],["cfg.photoUrl","Agent photo URL","URL photo"],["cfg.logoUrl","Logo URL","URL logo"],["cfg.leadEndpoint","Relay URL","URL lead"],["cfg.leadEmail","Fallback email","URL leademail or le"],["cfg.agentKey","Agent key (not a secret)","URL key or ak"],["cfg.mode","Which tools show","URL mode"],["cfg.showFinancing","Show the financing step","URL fin=0 or nl=1 hides it"],["cfg.lender.*","Lender card (name, NMLS, company, phone, email)","URL ln lm lp lk, or the config block"]].forEach(a=>out.push({key:a[0],label:a[1],step:"Agent config",input:"config",options:null,sendToCrm:"no",loftyTarget:"Agent identity is routing and branding, not a lead field. Relay maps agentKey to assignedUserId or pondId (never both)",appearsIn:"Header, footer, PDFs (agent only; the lender card appears only in Get financing info)",source:a[2]}));
  [["seller.share.*","Share controls (permit numbers, contact, amounts)","chips"],["seller.floorTypes","Floor types","chips"],["seller.parking.types","Parking and garage types","chips"],["seller.done.*","Step done or skipped","internal"],["seller.path","Quick or full path","internal"],["seller.step","Last step worked on (resume)","internal"]].forEach(a=>{if(!out.find(o=>o.key===a[0]))out.push({key:a[0],label:a[1],step:"internal",input:a[2],options:null,sendToCrm:"no",loftyTarget:"none",appearsIn:"Packet index"})});
  return out
}

/* ================= 7. SHELL: header, footer, home, agent page, router, start ================= */
const VIEWS=["home","seller","buyer","fin","agent","privacy"];
const agentSetupOn=()=>/[?&]setup=1(&|$)/.test(location.search)||(window.APPRAISAL_PREP_CONFIG&&window.APPRAISAL_PREP_CONFIG.agentSetup===true);
function navItems(){
  const n=[];
  if(CFG.mode!=="buyer")n.push(["seller","Selling"]);if(CFG.mode!=="seller")n.push(["buyer","Buying"]);
  if(CFG.showFinancing)n.push(["fin","Financing info"]);if(agentSetupOn())n.push(["agent","For agents"]);return n
}
const initials=n=>String(n||"").split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("");
function renderHeader(){
  const face=CFG.logoUrl?"":CFG.photoUrl?'<img class="face" src="'+esc(CFG.photoUrl)+'" alt="" width="44" height="44">':(CFG.agentName?'<span class="face mono" aria-hidden="true">'+esc(initials(CFG.agentName))+'</span>':"");
  const brand=(CFG.logoUrl?'<img class="logo" src="'+esc(CFG.logoUrl)+'" alt="'+esc(CFG.brokerage||agentName())+'" height="46">':"")+'<button type="button" class="brand" data-go="home" aria-label="Home, '+esc(agentName()+(CFG.brokerage?", "+CFG.brokerage:""))+'">'+face+'<span class="bt"><span class="bn">'+esc(agentName())+'</span>'+(CFG.brokerage?'<span class="bs">'+esc(CFG.brokerage)+'</span>':"")+'</span></button>';
  const cmp=CFG.chrome==="compact";$("#hdr").closest("header").classList.toggle("compact",cmp);$("#hdr").innerHTML=(cmp?"":'<div class="hb">'+brand+'</div>')+'<nav aria-label="Main"><ul>'+navItems().map(a=>'<li><button type="button" class="nv'+(S.ui.view===a[0]?" cur":"")+'" data-go="'+a[0]+'"'+(S.ui.view===a[0]?' aria-current="page"':"")+'>'+esc(a[1])+'</button></li>').join("")+'</ul></nav>'
}
function renderFooter(){
  const ph=CFG.phone?'<a href="tel:'+esc(CFG.phone.replace(/[^\d+]/g,""))+'">'+esc(fmtPhone(CFG.phone))+'</a>':"",em=CFG.email?'<a href="mailto:'+esc(CFG.email)+'">'+esc(CFG.email)+'</a>':"";
  const face=CFG.photoUrl?'<img class="ph" src="'+esc(CFG.photoUrl)+'" alt="'+esc(agentName())+'" width="56" height="56">':(CFG.agentName?'<span class="ph mono" aria-hidden="true">'+esc(initials(CFG.agentName))+'</span>':"");
  $("#ftr").innerHTML='<div class="acard">'+face+'<div><strong>'+esc(agentName())+'</strong>'+(CFG.brokerage?'<div>'+esc(CFG.brokerage)+(CFG.license?', License #'+esc(CFG.license):"")+'</div>':'')+'<div class="ac">'+ph+em+(CFG.website?'<a href="'+esc(safeUrl(CFG.website)||"#")+'" rel="noopener">'+esc(CFG.website.replace(/^https?:\/\//,""))+'</a>':"")+'</div>'+(hasAgent()?"":'<div class="small">Agent details have not been set for this page yet.</div>')+'</div></div>'+
   '<p class="small">This is a summary of property information and is not an official checklist or legal advice. It gives a general guide to what the new Uniform Appraisal Report asks about. It is not an appraisal, inspection or financing offer. For legal questions, ask your managing broker or an attorney.</p><p class="small eho">Equal Housing Opportunity. If you believe an appraisal reflects bias, tell your lender. <button type="button" class="lnk" data-go="privacy">Privacy policy</button></p>'
}
function show(v,opt){
  opt=opt||{};if(!VIEWS.includes(v)||(v==="agent"&&!agentSetupOn()))v="home";
  if(S.ui.view&&S.ui.view!==v)S.ui.prevView=S.ui.view;S.ui.view=v;VIEWS.forEach(x=>{const e=$("#v-"+x);if(e)e.hidden=x!==v});
  if(v==="home")renderHome();else if(v==="seller")renderSeller();else if(v==="buyer")renderBuyer();else if(v==="fin")renderFin();else if(v==="agent")renderAgent();else if(v==="privacy")renderPrivacy();
  renderHeader();
  if(v==="home"||v==="agent"||v==="privacy"){window.scrollTo(0,rootTop());const h=$("#v-"+v+" h1,#v-"+v+" h2");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true})}}
}
/* ---------- home ---------- */
const sellerStarted=()=>Object.keys(S.seller.prop).some(k=>k!=="state")||S.seller.kitchens.length||S.seller.done.home;
function heroArt(){
  if(CFG.heroImageUrl)return '<figure class="hero-art photo"><img src="'+esc(CFG.heroImageUrl)+'" alt="" width="960" height="600"></figure>';
  const labs=QUICK.map((s,i)=>{const b=SELLER_ROOMS.find(r=>r[0]===s.id)[1];return '<span class="pr static" style="left:'+pct4(b[0]/400)+';top:'+pct4(b[1]/200)+';width:'+pct4(b[2]/400)+';height:'+pct4(b[3]/200)+'"><span class="pn">'+(i+1)+'</span><span class="pl">'+esc(s.s)+'</span></span>'}).join("");
  return '<figure class="hero-art"><div class="plan hero-plan" aria-hidden="true">'+PLAN_SVG.replace(/class="rg"/g,'class="rg todo"')+labs+'</div><figcaption>The five rooms you fill in, in order.</figcaption></figure>'
}
function renderHome(){
  const started=sellerStarted(),st=started?stepById(S.seller.step).t:"";
  const sellOn=CFG.mode!=="buyer",buyOn=CFG.mode!=="seller";
  const sellBtn='<button type="button" class="btn '+(CFG.mode==="buyer"?"sec":"pri")+'" data-act="startSeller">'+(started?"Continue where I left off":"Start with my home")+'</button>';
  const buyBtn='<button type="button" class="btn '+(CFG.mode==="buyer"?"pri":"sec")+'" data-go="buyer">Start a walk-through</button>';
  $("#v-home").innerHTML=
  '<section class="hero"><div class="hero-txt"><p class="lab">'+esc(hasAgent()?"From "+agentName()+(CFG.brokerage?", "+CFG.brokerage:""):"Appraisal prep")+'</p><h1 id="hH" tabindex="-1">Get your home’s facts ready for the appraisal</h1>'+
  '<p class="lead">Appraisal requirements have changed, so an appraiser may need more information to complete a report. That includes more detail about updates to individual spaces in the home, such as the kitchen, bathrooms, bedrooms and basement. The appraiser will also note property concerns and possible structural issues. Answer a few questions here, and your agent can give the appraiser accurate facts.</p></div>'+heroArt()+'</section>'+
  '<section class="choices" aria-label="Choose one">'+
  (sellOn?'<article class="choice"><p class="lab">For sellers</p><h2>I’m selling</h2><p>Answer a few questions about your home. You get a packet for the appraiser and a prep sheet for you.</p>'+sellBtn+(started?'<p class="small">Saved on this device. You were on: '+esc(st)+'.</p>':'')+'</article>':'')+
  (buyOn?'<article class="choice"><p class="lab">For buyers</p><h2>I’m buying</h2><p>Use the checklist while you tour a home. It marks what to watch for and what to ask the seller.</p>'+buyBtn+'</article>':'')+
  '</section>'+
  '<p class="datenote">Not all loan types require the new appraisal form. Ask your loan officer if this will be required for you or your buyer’s loan.</p>'
}
ACTIONS.startSeller=()=>show("seller");
/* ---------- agent page ---------- */
function afDefaults(){const a=S.ui.af;if(a)return;S.ui.af={name:CFG.agentName,brokerage:CFG.brokerage,phone:CFG.phone,email:CFG.email,license:CFG.license,site:CFG.website,photo:CFG.photoUrl,logo:CFG.logoUrl,lead:CFG.leadEndpoint,leademail:CFG.leadEmail,key:CFG.agentKey,mode:CFG.mode,nofin:!CFG.showFinancing,base:""}}
function afLink(){
  afDefaults();const a=S.ui.af,p=new URLSearchParams();
  [["agent","name"],["brokerage","brokerage"],["phone","phone"],["email","email"],["license","license"],["site","site"],["photo","photo"],["logo","logo"],["lead","lead"],["leademail","leademail"],["key","key"]].forEach(([k,f])=>{if(a[f])p.set(k,a[f])});
  if(a.mode&&a.mode!=="both")p.set("mode",a.mode);if(a.nofin)p.set("fin","0");
  let base=a.base||"";if(!base&&/^https?:/.test(location.protocol))base=location.origin+location.pathname;
  return{base,url:base?base+"?"+p.toString():"",qs:p.toString()}
}
function afConfigObj(){afDefaults();const a=S.ui.af,o={agentName:a.name||"",brokerage:a.brokerage||"",phone:a.phone||"",email:a.email||"",license:a.license||"",website:a.site||"",photoUrl:a.photo||"",logoUrl:a.logo||"",leadEndpoint:a.lead||"",leadEmail:a.leademail||"",agentKey:a.key||"",mode:a.mode||"both",showFinancing:!a.nofin,complianceCleared:CFG.complianceCleared===true};return o}
function renderAgent(keep){
  afDefaults();const a=S.ui.af,L2=afLink();
  const confirms=[];Object.keys(OPTIONS).forEach(k=>OPTIONS[k].forEach(o=>{if(o.confirm)confirms.push([o.l,o.confirm])}));
  $("#v-agent").innerHTML='<div class="stepbody solo"><p class="lab">For agents</p><h2 id="aH" tabindex="-1">Set up your link</h2><p class="why lead">Set your details once, copy your link, and send the same link to every client. This page is for you, and clients do not need it.</p>'+
   '<div class="datebox"><h3>Dates to know</h3><ul class="plain"><li>November 2, 2026: the new report is required for new submissions. Some lenders have extra time, up to May 19, 2027.</li><li>May 20, 2027: every new report must be the new one.</li><li>Confirm with the lender which version applies to each loan.</li></ul></div>'+
   block("Your details",grid(fld("ui.af.name","Your name",{am:"name"}),fld("ui.af.brokerage","Brokerage"),fld("ui.af.phone","Phone",{t:"tel"}),fld("ui.af.email","Email",{t:"email"}),fld("ui.af.license","License number",{opt:1}),fld("ui.af.site","Website",{opt:1}),fld("ui.af.photo","Photo address (https)",{opt:1}),fld("ui.af.logo","Logo address (https)",{opt:1}))+
     fld("ui.af.mode","Which tools do you want to show?",{t:"seg",opts:[{v:"both",l:"Selling and buying"},{v:"seller",l:"Selling only"},{v:"buyer",l:"Buying only"}],rr:1})+
     '<label class="chip wide chk"><input type="checkbox" data-p="ui.af.nofin" data-rr="1"'+(a.nofin?" checked":"")+'><span>Hide Financing info</span></label>')+
   block("Where client requests go",grid(fld("ui.af.lead","Relay address (https)",{opt:1,why:"A small server that adds your CRM key. Leave it blank to send by email."}),fld("ui.af.leademail","Email for requests",{t:"email",opt:1,why:"Used when there is no relay. Defaults to your email."}),fld("ui.af.key","Agent key",{opt:1,why:"An ID your relay uses to find you. It is not a password."})))+
   block("Your link",(L2.url?'<textarea readonly rows="3" id="linkBox">'+esc(L2.url)+'</textarea>':'<p class="why">Paste the web address of this page so the link can be built.</p>'+fld("ui.af.base","Page address",{opt:1,ph:"https://example.com/appraisal-prep"})+'<textarea readonly rows="2" id="linkBox">'+esc(L2.qs?"?"+L2.qs:"")+'</textarea>')+
     '<div class="rowbtn"><button type="button" class="btn pri" data-act="copyLink">Copy link</button><button type="button" class="btn sec" data-act="copyMsg">Copy a message for clients</button><button type="button" class="btn sec" data-act="copyCfg">Copy embed settings</button><button type="button" class="btn sec" data-act="preview">Preview as a client</button><button type="button" class="btn sec" data-act="previewDemo">Preview with demo emails</button><button type="button" class="btn sec" data-act="copyMailer">Copy mailer entry</button></div>')+
   block("Before you share this",(CFG.complianceCleared?'<div class="gate" role="note"><p><strong>Compliance status: marked cleared in your settings.</strong> Keep the written sign-off on file.</p></div>':'<div class="gate" role="note"><p><strong>Compliance status: NOT CLEARED.</strong></p><ul class="plain"><li>Compliance review of Get financing info (RESPA Section 8 co-marketing): NOT CLEARED. Question for compliance: does this co-marketing arrangement meet the rules?</li><li>Equal Housing and bias wording: pending compliance approval. Question for compliance: is this wording acceptable?</li><li>The on-screen Draft for review notice is off by default. To show it, set showDraftNotice to true. After written sign-off, set complianceCleared to true.</li></ul></div>')+'<ul class="plain"><li>Send the same link to every client. Sending it to some clients and not others can raise fair housing problems.</li><li>Have your brokerage review Get financing info before launch. A tool that sends financing requests to a lender needs a written compliance review (RESPA Section 8 and the lender’s disclosure rules). This tool does not decide that for you.</li><li>When the appraisal is ordered, send the packet through the channel your lender or the appraisal company asks for. Give facts and papers about the property. Do not pick comparable sales, suggest adjustments, or hint at a value.</li><li>Nothing leaves a client’s device unless they send it or use Get financing info and tick the box.</li></ul>')+
   (confirms.length?'<details class="more"><summary>Wording to double-check</summary><p class="why">These option lists are in the CONFIG block at the top of the file. Change them there if your appraiser uses different wording.</p><ul class="plain">'+confirms.map(c=>'<li><strong>'+esc(c[0])+'.</strong> '+esc(c[1])+'</li>').join("")+'</ul></details>':"")+'</div>';
  if(!keep){const e=$("#aH");if(e)e.focus({preventScroll:true})}
}
function copyText(t,msg){const done=()=>toast(msg||"Copied");try{navigator.clipboard.writeText(t).then(done,()=>{fb()})}catch(e){fb()}function fb(){const x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy")}catch(e){}x.remove();done()}}
ACTIONS.copyLink=()=>copyText(afLink().url||afLink().qs,"Link copied");
ACTIONS.copyCfg=()=>copyText("<script>\nwindow.APPRAISAL_PREP_CONFIG = "+JSON.stringify(afConfigObj(),null,2)+";\n<\/script>","Settings copied");
ACTIONS.copyMsg=()=>{const l=afLink().url||"[your link]";copyText("Hi, here is a short tool that helps you get the facts ready for your home appraisal.\n\n"+l+"\n\n"+(S.ui.af.name||PLACEHOLDER_AGENT),"Message copied")};
ACTIONS.previewDemo=()=>{const u=afLink().url;if(u)window.open(u+(u.includes("?")?"&":"?")+"demo=1","_blank","noopener");else toast("Add the page address first.")};
ACTIONS.copyMailer=()=>{afDefaults();const a=S.ui.af;if(!a.key){toast("Add an agent key first.");return}const o={};o[a.key]={name:a.name||"",fromName:(a.name||"")+(a.brokerage?" | "+a.brokerage:""),title:"",brokerage:a.brokerage||"",email:a.email||"",phone:a.phone||"",logo:a.logo||""};copyText(JSON.stringify(o,null,2).slice(2,-2).trim()+",","Mailer entry copied. Add it to AGENTS.")};
ACTIONS.preview=()=>{const u=afLink().url;if(u)window.open(u,"_blank","noopener");else toast("Add the page address first.")};
/* ---------- mount and start ---------- */
let ROOT=null;const SCRIPT_EL=document.currentScript;
function mount(){
  let host=document.getElementById("apt-root");
  if(!host){host=document.createElement("div");host.id="apt-root";if(SCRIPT_EL&&SCRIPT_EL.parentNode&&SCRIPT_EL.parentNode!==document.head)SCRIPT_EL.parentNode.insertBefore(host,SCRIPT_EL.nextSibling);else document.body.appendChild(host)}
  host.classList.add("lrg-appraisal");ROOT=host;
  host.innerHTML='<a class="sr skip" href="#aptMain">Skip to content</a>'+(CFG.showDraftNotice&&!CFG.complianceCleared?'<div class="draftbar" role="note"><div class="wrap">Draft for review: not for client use until compliance review is complete</div></div>':"")+'<header class="top"><div class="wrap" id="hdr"></div></header><main id="aptMain" class="wrap"><section class="view" id="v-home"></section><section class="view" id="v-seller" hidden></section><section class="view" id="v-buyer" hidden></section><section class="view" id="v-fin" hidden></section><section class="view" id="v-agent" hidden></section><section class="view" id="v-privacy" hidden></section></main><footer class="foot"><div class="wrap" id="ftr"></div></footer><div id="toast" class="toast" role="status" aria-live="polite"></div><div id="live" class="sr" aria-live="polite"></div><div id="ov" class="ov" hidden></div>';
  host.addEventListener("click",onClick);host.addEventListener("change",onChange);host.addEventListener("change",onFile);host.addEventListener("input",onInput);
  host.addEventListener("submit",e=>{if(e.target.id==="finForm")submitFin(e);else if(e.target.id==="mpForm")submitMp(e)});
  host.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#ov").hidden)ACTIONS.ovClose();if(e.key==="Enter"&&e.target.id==="newHome"){e.preventDefault();ACTIONS.addHome()}});
  host.addEventListener("toggle",e=>{const d=e.target;if(d&&d.dataset&&d.dataset.sec){S.ui.bOpen[d.dataset.sec]=d.open}},true);
  window.addEventListener("pageshow",()=>{});
}
function loadDemo(){
  try{if(!/[?&]demo=1(&|$)/.test(location.search)||store.get("apt:seller2",null))return;
  const s=newSeller();
  s.prop={state:"UT",addr:"123 Sample Street",city:"Sample City",zip:"84000",type:"sfr",year:"1994",beds:"4",fullBaths:"2",halfBaths:"1",occupancy:"owner",converted:"y",convertedNote:"Garage turned into a bedroom, finished 2016"};
  s.kitchens=[{id:uid(),name:"Main kitchen",status:"part",when:"1to5",cond:"typ",upd:{},note:"New counters and sink in 2022. Cabinets are original.",proof:{}}];
  s.baths=[{id:uid(),name:"Main bathroom",type:"full",status:"none",cond:"typ",upd:{}}];
  s.sys={roof:{mat:"asph",band:"1to10",year:"2021",cond:"typ",leak:"n"}};s.beds={main:"1",upper:"4",below:"0"};s.parking={types:{built:true},drive:"2",surface:"asphalt"};s.garage={spaces:"2",sqft:"460",cond:"typ",dmg:"n",conv:"n"};s.flooringStatus="none";s.floorTypes={carpet:true,hard:true};s.floors={carpet:{where:"All bedrooms and living areas",cond:"dmgf"},hard:{where:"Kitchen and hallways",cond:"typ"}};
  s.hasProblems="y";
  s.quick={rail:{on:true,where:"Back deck stairs",affect:"y",status:"fixed",proof:{who:"Owner",date:"5/2025",proof:{}}}};
  s.access={grab:true};
  s.meta={demo:true};
  S.seller=s;S.seller.v=2}catch(e){}
}
function init(){
  CFG=readCfg();loadState();loadDemo();mount();wakeMailer();
  if(CFG.loadFonts&&safeUrl(CFG.fontUrl)){try{const l=document.createElement("link");l.rel="stylesheet";l.href=safeUrl(CFG.fontUrl);document.head.appendChild(l)}catch(e){}}
  if(document.title&&!/appraisal/i.test(document.title)){}
  renderFooter();
  try{if(window.parent!==window&&window.ResizeObserver){let last=0;new ResizeObserver(()=>{const h=Math.ceil(document.documentElement.scrollHeight);if(h!==last){last=h;window.parent.postMessage({type:"lrg-appraisal-height",height:h},"*")}}).observe(document.body)}}catch(e){}
  const v=CFG.mode==="buyer"?"home":"home";show(v)
}
window.APT={version:"2026-11-22",init:init,state:S,cfg:()=>CFG,options:OPTIONS,models:MODELS,fieldMap:()=>FIELD_MAP(),show:show};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();

})();
