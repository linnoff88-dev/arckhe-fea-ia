const navToggle=document.getElementById("nav-toggle"),navMenu=document.getElementById("nav-menu");navToggle&&navToggle.addEventListener("click",()=>{navMenu.classList.toggle("active")});const navLinks=document.querySelectorAll(".nav-link");navLinks.forEach(e=>{e.addEventListener("click",()=>{navMenu.classList.remove("active")})});const observerOptions={root:null,threshold:.1,rootMargin:"0px 0px -50px 0px"},observer=new IntersectionObserver(e=>{e.forEach(t=>{t.isIntersecting&&(t.target.style.opacity="1",t.target.style.transform="translateY(0)")})},observerOptions),moduleCards=document.querySelectorAll(".module-card");moduleCards.forEach(e=>{e.style.opacity="0",e.style.transform="translateY(30px)",e.style.transition="opacity 0.6s ease, transform 0.6s ease",observer.observe(e)});const featureCards=document.querySelectorAll(".feature-card");featureCards.forEach(e=>{e.style.opacity="0",e.style.transform="translateY(30px)",e.style.transition="opacity 0.6s ease, transform 0.6s ease",observer.observe(e)});const header=document.querySelector(".header");let lastScroll=0;window.addEventListener("scroll",()=>{const e=window.pageYOffset;e>10?header.style.boxShadow="0 2px 10px rgba(0, 0, 0, 0.3)":header.style.boxShadow="none",lastScroll=e}),document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",function(t){t.preventDefault();const s=document.querySelector(this.getAttribute("href"));if(s){const a=s.getBoundingClientRect().top+window.pageYOffset-80;window.scrollTo({top:a,behavior:"smooth"})}})});const animateCounter=(e,t,s=2e3)=>{const o=t/(s/16);let a=0;const r=setInterval(()=>{a+=o,a>=t&&(a=t,clearInterval(r));let i=Math.floor(a);e.textContent.includes("k")?i=(i/1e3).toFixed(0)+"k+":e.textContent.includes("h")?i=i+"h":e.textContent.includes("%")&&(i=i+"%"),e.textContent=i},16)},statsObserver=new IntersectionObserver(e=>{e.forEach(t=>{if(t.isIntersecting&&!t.target.classList.contains("animated")){t.target.classList.add("animated");const s=t.target.querySelector(".stat-number");if(s){const n=s.textContent,o=parseInt(n.replace(/[^0-9]/g,""));isNaN(o)||(s.textContent="0",setTimeout(()=>animateCounter(s,o),200))}}})},{threshold:.5});document.querySelectorAll(".stat").forEach(e=>{statsObserver.observe(e)});const codeText=`from agno import Agent

agent = Agent(
    name="Assistant",
    model="claude-3-7-sonnet",
    tools=[search_web, analyze_data]
)

response = agent.run(
    "Analyze market trends"
)

# \u{1F680} Agente pronto para produ\xE7\xEAo!`;let codeIndex=0;const codeElement=document.querySelector(".card-code code");if(codeElement){codeElement.textContent="";const e=()=>{codeIndex<codeText.length?(codeElement.textContent+=codeText.charAt(codeIndex),codeIndex++,setTimeout(e,30)):codeElement.innerHTML=highlightCode(codeElement.textContent)},t=new IntersectionObserver(n=>{n.forEach(o=>{o.isIntersecting&&codeIndex===0&&setTimeout(e,500)})},{threshold:.3}),s=document.querySelector(".visual-card");s&&t.observe(s)}function highlightCode(e){return e.replace(/\b(from|import|def|class|return|if|else|for|while|in|as)\b/g,'<span class="code-keyword">$1</span>').replace(/\b(agno|Agent)\b/g,'<span class="code-module">$1</span>').replace(/"([^"]*)"/g,'"<span class="code-string">$1</span>"').replace(/#(.*)$/gm,'<span class="code-comment">#$1</span>')}class ParticleBackground{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.particles=[],this.particleCount=50,this.resize(),this.init(),this.animate(),window.addEventListener("resize",()=>this.resize())}resize(){this.canvas.width=window.innerWidth,this.canvas.height=window.innerHeight}init(){this.particles=[];for(let t=0;t<this.particleCount;t++)this.particles.push({x:Math.random()*this.canvas.width,y:Math.random()*this.canvas.height,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,radius:Math.random()*2+1})}animate(){this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.particles.forEach((t,s)=>{t.x+=t.vx,t.y+=t.vy,t.x<0&&(t.x=this.canvas.width),t.x>this.canvas.width&&(t.x=0),t.y<0&&(t.y=this.canvas.height),t.y>this.canvas.height&&(t.y=0),this.ctx.beginPath(),this.ctx.arc(t.x,t.y,t.radius,0,Math.PI*2),this.ctx.fillStyle="rgba(0, 217, 255, 0.5)",this.ctx.fill(),this.particles.slice(s+1).forEach(n=>{const o=t.x-n.x,a=t.y-n.y,r=Math.sqrt(o*o+a*a);r<100&&(this.ctx.beginPath(),this.ctx.strokeStyle=`rgba(0, 217, 255, ${(1-r/100)*.2})`,this.ctx.lineWidth=1,this.ctx.moveTo(t.x,t.y),this.ctx.lineTo(n.x,n.y),this.ctx.stroke())})}),requestAnimationFrame(()=>this.animate())}}const particleCanvas=document.getElementById("particle-canvas");particleCanvas&&new ParticleBackground(particleCanvas);const codeBlock=document.querySelector(".card-code pre");if(codeBlock){const e=document.createElement("button");e.textContent="Copy",e.className="copy-code-btn",e.style.cssText=`
        position: absolute;
        top: 60px;
        right: 20px;
        padding: 8px 16px;
        background: rgba(0, 217, 255, 0.2);
        color: #00D9FF;
        border: 1px solid rgba(0, 217, 255, 0.3);
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.875rem;
        font-weight: 600;
        transition: all 0.3s;
    `,e.addEventListener("click",()=>{const s=codeBlock.textContent;navigator.clipboard.writeText(s).then(()=>{e.textContent="Copied!",setTimeout(()=>{e.textContent="Copy"},2e3)})});const t=document.querySelector(".visual-card");t&&(t.style.position="relative",t.appendChild(e))}const lazyImages=document.querySelectorAll("img[data-src]"),imageObserver=new IntersectionObserver(e=>{e.forEach(t=>{if(t.isIntersecting){const s=t.target;s.src=s.dataset.src,s.removeAttribute("data-src"),imageObserver.unobserve(s)}})});lazyImages.forEach(e=>imageObserver.observe(e)),console.log(`
%c\u{1F916} Engenharia de Agentes de IA 2.0

%cBem-vindo ao curso mais completo de Engenharia de Agentes!

Interessado em contribuir? Acesse:
\u{1F449} https://github.com/linnoff88-dev/FEA-IA

`,"font-size: 24px; font-weight: bold; color: #00D9FF;","font-size: 14px; color: #9CA3AF;");
