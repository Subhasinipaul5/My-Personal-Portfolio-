
// CERT BUTTONS
var certBtnIds=["b0","b1","b2","b3","b4","b5"];
certBtnIds.forEach(function(id){
  var btn=document.getElementById(id);
  if(!btn) return;
  btn.addEventListener("click",function(){
    var type=btn.getAttribute("data-type");
    document.getElementById("mttl").textContent=CERT_TITLES[id]||"Certificate";
    var body=document.getElementById("mbody");
    if(type==="pdf"){
      body.innerHTML='<iframe src="'+CERT_PDFS[id]+'" style="width:100%;height:100%;border:none"></iframe>';
    } else {
      body.innerHTML='<img src="'+CERT_IMGS[id]+'" style="width:100%;height:100%;object-fit:contain;padding:14px" alt="'+CERT_TITLES[id]+'">';
    }
    document.getElementById("modal").classList.add("open");
  });
});
document.getElementById("mclose").addEventListener("click",function(){
  document.getElementById("modal").classList.remove("open");
  document.getElementById("mbody").innerHTML="";
});
document.getElementById("modal").addEventListener("click",function(e){
  if(e.target===this){this.classList.remove("open");document.getElementById("mbody").innerHTML="";}
});

// CURSOR
var cur=document.getElementById("cur"),curt=document.getElementById("curt");
var mx=0,my=0,tx=0,ty=0;
document.addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;cur.style.left=mx+"px";cur.style.top=my+"px";});
setInterval(function(){tx+=(mx-tx)*.12;ty+=(my-ty)*.12;curt.style.left=tx+"px";curt.style.top=ty+"px";},16);
document.querySelectorAll("a,button,.pcard,.stat,.cert-card,.acard").forEach(function(el){
  el.addEventListener("mouseenter",function(){cur.style.transform="translate(-50%,-50%) scale(2.2)";cur.style.background="var(--s)";});
  el.addEventListener("mouseleave",function(){cur.style.transform="translate(-50%,-50%) scale(1)";cur.style.background="var(--p)";});
});

// SCROLL PROGRESS
var sfill=document.getElementById("sfill");
window.addEventListener("scroll",function(){sfill.style.height=(window.scrollY/(document.body.scrollHeight-window.innerHeight)*100)+"%";});

// BACKGROUND
(function(){
  var c=document.getElementById("bgc"),ctx=c.getContext("2d"),W,H,t=0,mmx=.5,mmy=.5;
  function resize(){W=c.width=window.innerWidth;H=c.height=window.innerHeight;}
  resize();window.addEventListener("resize",resize);
  window.addEventListener("mousemove",function(e){mmx=e.clientX/W;mmy=e.clientY/H;});
  function draw(){
    ctx.clearRect(0,0,W,H);t+=.003;
    var g=ctx.createRadialGradient(mmx*W,mmy*H,0,mmx*W,mmy*H,W*.55);
    g.addColorStop(0,"rgba(114,9,183,.065)");g.addColorStop(1,"rgba(3,0,28,0)");
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    var r,i,x,y;
    for(r=0;r<=12;r++){y=r*H/12+Math.sin(t*1.5+r*.4)*3;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.strokeStyle="rgba(0,245,212,"+(.03+Math.sin(t+r)*.012)+")";ctx.lineWidth=.5;ctx.stroke();}
    for(i=0;i<=18;i++){x=i*W/18+Math.sin(t+i*.5)*2;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.strokeStyle="rgba(114,9,183,"+(.03+Math.cos(t*1.2+i)*.012)+")";ctx.lineWidth=.5;ctx.stroke();}
    for(i=0;i<14;i++){var px=((i*173+t*18)%W+W)%W,py=((i*97+t*11)%H+H)%H;ctx.beginPath();ctx.arc(px,py,1,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,"+(.1+Math.sin(t+i)*.06)+")";ctx.fill();}
    requestAnimationFrame(draw);
  }
  draw();
})();

// FLOAT STRIP
var skills=["Python","C++","Java","SQL","English","Hindi","Bengali","Odia","German (Learning)","HTML","CSS","JavaScript","Node.js","Express.js","MongoDB","PostgreSQL","MySQL","VS Code","Postman","GitHub","Netlify","Render","Razorpay","Cloud Computing"];
var ft=document.getElementById("fttrack");
skills.concat(skills).forEach(function(s){var d=document.createElement("div");d.className="ftag";d.textContent=s;ft.appendChild(d);});

// SKILL WHEEL
var cats=[
  {lbl:"LANG<br>UAGES",cc:"cc-0",sc:"sc-0",lc:"rgba(247,37,133,.5)",items:["Python","C++","C","Java","SQL","English","Hindi","Bengali","Odia","German (Learning)"]},
  {lbl:"FRONT<br>END",cc:"cc-1",sc:"sc-1",lc:"rgba(0,245,212,.5)",items:["HTML","CSS","JavaScript"]},
  {lbl:"BACK END<br>& DB",cc:"cc-2",sc:"sc-2",lc:"rgba(255,214,10,.5)",items:["Node.js","Express.js","MongoDB","PostgreSQL","MySQL"]},
  {lbl:"TOOLS &<br>PLATFORMS",cc:"cc-3",sc:"sc-3",lc:"rgba(76,201,240,.5)",items:["VS Code","Postman","GitHub","Netlify","Render","Razorpay","Codetantra"]}
];
var curCat=0;
function buildWheel(idx){
  var cat=cats[idx];
  var container=document.getElementById("wheelContainer");
  var svg=document.getElementById("wheelSVG");
  var center=document.getElementById("centerCircle");
  center.className="center-circle "+cat.cc;
  center.innerHTML=cat.lbl;
  container.querySelectorAll(".skill-circle").forEach(function(e){e.remove();});
  svg.innerHTML="";
  var W=container.offsetWidth||600;
  var H=container.offsetHeight||600;
  var cx=W/2, cy=H/2;
  var n=cat.items.length;
  // Skill circle size — bigger for readability
  var sz=n<=3?100:n<=5?92:n<=7?86:80;
  // Radius: ensure circles stay inside container
  var R=Math.min(cx,cy)-(sz/2+12);
  cat.items.forEach(function(s,i){
    var angle=(2*Math.PI*i/n)-(Math.PI/2);
    var rx=cx+R*Math.cos(angle);
    var ry=cy+R*Math.sin(angle);
    var dx=rx-cx,dy=ry-cy,dist=Math.sqrt(dx*dx+dy*dy)||1;
    var ux=dx/dist,uy=dy/dist;
    // Draw line from edge of center circle (r=82) to edge of skill circle
    var line=document.createElementNS("http://www.w3.org/2000/svg","line");
    line.setAttribute("x1",cx+ux*82);line.setAttribute("y1",cy+uy*82);
    line.setAttribute("x2",rx-ux*(sz/2+3));line.setAttribute("y2",ry-uy*(sz/2+3));
    line.setAttribute("stroke",cat.lc);
    line.setAttribute("stroke-width","1.6");
    line.setAttribute("stroke-dasharray","5,4");
    svg.appendChild(line);
    var el=document.createElement("div");
    el.className="skill-circle "+cat.sc;
    el.textContent=s;
    el.style.cssText="width:"+sz+"px;height:"+sz+"px;left:"+(rx-sz/2)+"px;top:"+(ry-sz/2)+"px;transform:scale(0);";
    container.appendChild(el);
    (function(elem,delay){
      setTimeout(function(){
        elem.style.transition="transform .45s cubic-bezier(.34,1.56,.64,1)";
        elem.style.transform="scale(1)";
      },delay);
    })(el, i*60+80);
  });
}
function switchCat(idx){
  curCat=idx;
  document.querySelectorAll(".cat-tab").forEach(function(t,i){t.classList.toggle("active",i===idx);});
  buildWheel(idx);
}
setTimeout(function(){buildWheel(0);},350);
window.addEventListener("resize",function(){buildWheel(curCat);});

// SCROLL REVEAL
var obs=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add("visible");});
},{threshold:.06,rootMargin:"0px 0px -30px 0px"});
document.querySelectorAll(".rev").forEach(function(el){obs.observe(el);});
