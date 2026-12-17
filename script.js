var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
var rvObs=null;
function rv(root){
  if(RM||!("IntersectionObserver" in window))return;
  document.documentElement.classList.add("rv");
  if(!rvObs)rvObs=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll(":scope > [data-rv]").forEach(function(n){n.classList.add("in")});rvObs.unobserve(e.target)}});
  },{threshold:.15,rootMargin:"0px 0px -8% 0px"});
  (root||document).querySelectorAll("[data-rv]:not(.in)").forEach(function(n){if(n.parentElement)rvObs.observe(n.parentElement)});
}
(function(){
  var views=["portfolio","about","service","resume","works","contact"];
  var nav=document.querySelector("nav"),ind=nav.querySelector(".ind");
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  function place(animate){
    var cur=nav.querySelector('[aria-current="page"]');
    if(!cur)return;
    if(!animate)ind.style.transition="none";
    ind.style.width=cur.offsetWidth+"px";
    ind.style.transform="translateX("+cur.offsetLeft+"px)";
    if(!animate){void ind.offsetWidth;ind.style.transition="";}
  }
  function apply(first){
    var h=(location.hash||"").replace("#","");
    if(views.indexOf(h)<0)h="portfolio";
    views.forEach(function(v){document.getElementById("v-"+v).classList.toggle("on",v===h)});
    document.querySelectorAll("[data-nav]").forEach(function(a){
      if(a.dataset.nav===h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
    });
    window.scrollTo({top:0,left:0,behavior:"instant"});
    if(window.fitName)window.fitName();
    place(!first);
  }
  function show(first){
    var go=function(){apply(first)};
    if(!first&&!reduce&&document.startViewTransition)document.startViewTransition(go);else go();
  }
  window.addEventListener("hashchange",function(){show(false)});
  window.addEventListener("resize",function(){place(false)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(false)});
  show(true);
})();


(function(){
  rv(document.getElementById("sec-photos"));
  var name=document.getElementById("name");
  if(name){
    var n=0;
    name.querySelectorAll(".ln").forEach(function(ln){
      var t=ln.getAttribute("data-t");ln.textContent="";ln.setAttribute("aria-hidden","true");
      t.split("").forEach(function(c){var s=document.createElement("span");s.className="ch";s.textContent=c;s.style.setProperty("--i",n++);ln.appendChild(s)});
    });
  }
  function fit(){
    if(!name)return;
    var w=name.parentElement.clientWidth;if(!w)return;
    name.style.fontSize="100px";
    var m=0;name.querySelectorAll(".ln").forEach(function(l){m=Math.max(m,l.offsetWidth)});
    if(m)name.style.fontSize=(100*w/m*0.995)+"px";
  }
  window.fitName=fit;
  window.addEventListener("resize",fit);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  document.querySelectorAll("[data-scroll]").forEach(function(a){
    a.addEventListener("click",function(e){
      e.preventDefault();
      var t=document.getElementById(a.getAttribute("data-scroll"));
      if(t)t.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"});
    });
  });
  var hp=document.createElement("div");hp.className="hp";hp.setAttribute("aria-hidden","true");
  var hpi=document.createElement("img");hpi.alt="";hp.appendChild(hpi);document.body.appendChild(hp);
  function move(e){
    var x=e.clientX+28,y=e.clientY-hp.offsetHeight/2;
    x=Math.min(x,window.innerWidth-hp.offsetWidth-12);
    y=Math.max(12,Math.min(y,window.innerHeight-hp.offsetHeight-12));
    hp.style.transform="translate("+x+"px,"+y+"px)";
  }
  window.homeList=function(items){
    var ul=document.getElementById("home-list");if(!ul)return;
    ul.textContent="";
    items.forEach(function(p,i){
      var li=document.createElement("li"),a=document.createElement("a");a.href="#works";
      var no=document.createElement("span");no.className="n";no.textContent=String(i+1).padStart(2,"0");
      var b=document.createElement("b");b.textContent=p.title;
      var m=document.createElement("i");m.textContent=p.lang||"";
      a.appendChild(no);a.appendChild(b);a.appendChild(m);li.appendChild(a);ul.appendChild(li);
      if(p.shots&&p.shots.length&&window.shotSrc){
        a.addEventListener("mouseenter",function(e){hpi.src=window.shotSrc(p.shots[0][0]);move(e);hp.classList.add("on")});
        a.addEventListener("mousemove",move);
        a.addEventListener("mouseleave",function(){hp.classList.remove("on")});
      }
    });
  };
})();
(function(){
  var USER="Jirakornnn";
  var data=[
    {repo:"MoneyFlow",title:"MoneyFlow",lang:"Java",desc:"แอปบันทึกรายรับ-รายจ่าย (Expense Tracker) โปรเจกต์แอปตัวแรกของผม มีหน้าภาพรวม ธุรกรรม หมวดหมู่ และรายงานประจำเดือนที่ Export เป็น CSV ได้",shots:[["mf-1","ภาพรวมการเงิน"],["mf-2","จัดการธุรกรรม"],["mf-3","จัดการหมวดหมู่"],["mf-4","รายงานประจำเดือน"]]},
    {repo:"DESKTOP-CLEANER",title:"Desktop Cleaner",lang:"Python",desc:"โปรแกรมจัดระเบียบไฟล์บน Desktop เขียนด้วย Python สแกนไฟล์ แยกเข้าโฟลเดอร์ตามกฎที่ตั้งเอง หาไฟล์ซ้ำ ดูประวัติ และย้อนกลับด้วย Undo ได้",shots:[["dc-1","Dashboard"],["dc-2","Cleaner"],["dc-3","Duplicate files"],["dc-4","Rules"],["dc-5","History"],["dc-6","Settings"]]},
    {repo:"Scientific-Calculator",title:"Scientific Calculator",lang:"JavaScript",desc:"เครื่องคิดเลขวิทยาศาสตร์ มี 3 โหมด ได้แก่ พื้นฐาน วิทย์ (fx) และสูตร",shots:[["calc-1","โหมดพื้นฐาน"],["calc-2","โหมดวิทย์ (fx)"],["calc-3","โหมดสูตร"]]},
    {repo:"Password-Generator",title:"Password Generator",lang:"CSS",desc:"เว็บสร้างรหัสผ่าน ปรับความยาว เลือกตัวพิมพ์ใหญ่ ตัวพิมพ์เล็ก ตัวเลข และสัญลักษณ์ได้ พร้อมแสดงความแข็งแรงของรหัสผ่าน",shots:[["pw-1","หน้าสร้างรหัสผ่าน"]]},
    {repo:"Web-Scraper",title:"Web Scraper",lang:"Python",desc:"ระบบดึงข้อมูลจากเว็บไซต์ ใส่ลิงก์ กดเริ่มดึงข้อมูล แล้วบันทึกผลเป็นไฟล์ CSV ได้",shots:[["ws-1","หน้าโปรแกรม"]]}
  ];
  var list=document.getElementById("w-list"),meta=document.getElementById("w-meta");
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
  function src(n){return "shots/"+n+".jpg"}
  window.shotSrc=src;
  function arrowIcon(){
    var ns="http://www.w3.org/2000/svg",s=document.createElementNS(ns,"svg"),p=document.createElementNS(ns,"path");
    s.setAttribute("viewBox","0 0 24 24");s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");
    s.setAttribute("stroke-width","2");s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");
    s.setAttribute("aria-hidden","true");p.setAttribute("d","M7 17L17 7M9 7h8v8");s.appendChild(p);return s;
  }
  function card(p,i){
    var art=el("article","proj"),v=el("div","viewer"),stage=el("div","stage"),cap=el("p","cap");
    if(p.shots.length){
      var img=el("img");img.loading="lazy";stage.appendChild(img);stage.setAttribute("data-rv","");
      var th=el("div","thumbs"),btns=[];
      var set=function(k){
        var s=p.shots[k];img.style.opacity=0;
        setTimeout(function(){img.src=src(s[0]);img.alt=p.title+" "+s[1];img.style.opacity=1},p.shots.length&&img.src?120:0);
        cap.textContent=s[1]+(p.shots.length>1?"  ("+(k+1)+"/"+p.shots.length+")":"");
        btns.forEach(function(b,j){b.setAttribute("aria-current",j===k?"true":"false")});
      };
      p.shots.forEach(function(s,k){
        var b=el("button");b.type="button";b.setAttribute("aria-label",p.title+" "+s[1]);
        var t=el("img");t.src=src(s[0]);t.alt="";b.appendChild(t);
        b.addEventListener("click",function(){set(k)});btns.push(b);th.appendChild(b);
      });
      v.appendChild(stage);v.appendChild(cap);if(p.shots.length>1)v.appendChild(th);
      img.style.opacity=1;img.src=src(p.shots[0][0]);img.alt=p.title+" "+p.shots[0][1];
      cap.textContent=p.shots[0][1]+(p.shots.length>1?"  (1/"+p.shots.length+")":"");
      btns[0].setAttribute("aria-current","true");
    }else{
      stage.className="stage empty";stage.textContent="ยังไม่มีภาพตัวอย่าง";v.appendChild(stage);
    }
    var info=el("div","p-info");
    info.appendChild(el("span","w-n",String(i+1).padStart(2,"0")));
    info.appendChild(el("h3","",p.title));
    if(p.desc)info.appendChild(el("p","p-desc",p.desc));
    info.appendChild(el("p","p-meta",[p.lang,p.stars?"★ "+p.stars:""].filter(Boolean).join("  |  ")));
    var a=el("a","btn");a.appendChild(document.createTextNode("ดูโค้ดบน GitHub"));a.appendChild(arrowIcon());a.href=p.url||("https://github.com/"+USER+"/"+p.repo);a.target="_blank";a.rel="noopener";
    info.appendChild(a);
    art.appendChild(v);art.appendChild(info);return art;
  }
  function render(items){
    list.textContent="";
    if(!items.length){list.appendChild(el("p","small","ยังไม่มีโปรเจกต์ที่ปักดาว"));return}
    items.forEach(function(p,i){list.appendChild(card(p,i))});
    if(window.homeList)window.homeList(items);
    rv(list);
    meta.textContent=items.length+" โปรเจกต์ที่ปักดาวไว้บน GitHub";
  }
  render(data);
  var ctl=window.AbortController?new AbortController():null;
  var timer=setTimeout(function(){if(ctl)ctl.abort()},6000);
  fetch("https://api.github.com/users/"+USER+"/starred?per_page=100",ctl?{signal:ctl.signal}:{})
    .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
    .then(function(rows){
      clearTimeout(timer);
      var mine={};
      rows.forEach(function(r){if(r.owner&&r.owner.login===USER)mine[r.name.toLowerCase()]=r});
      var out=[];
      data.forEach(function(p){var r=mine[p.repo.toLowerCase()];if(r){p.stars=r.stargazers_count;p.url=r.html_url;out.push(p);delete mine[p.repo.toLowerCase()]}});
      Object.keys(mine).forEach(function(k){var r=mine[k];out.push({repo:r.name,title:r.name,lang:r.language||"",desc:r.description||"",shots:[],stars:r.stargazers_count,url:r.html_url})});
      render(out);
    })
    .catch(function(){clearTimeout(timer)});
})();

(function(){
  if(RM||!matchMedia("(hover:hover)").matches)return;
  var cur=null;
  function reset(){if(cur){cur.style.transform="";cur=null}}
  document.addEventListener("mousemove",function(e){
    var t=e.target.closest&&e.target.closest(".btn,.go,.cue");
    if(!t){reset();return}
    if(cur&&cur!==t)reset();
    cur=t;
    var r=t.getBoundingClientRect();
    var dx=(e.clientX-(r.left+r.width/2))*.22,dy=(e.clientY-(r.top+r.height/2))*.22;
    var cap=8;dx=Math.max(-cap,Math.min(cap,dx));dy=Math.max(-cap,Math.min(cap,dy));
    t.style.transform="translate("+dx+"px,"+dy+"px)";
  });
  document.addEventListener("mouseleave",reset);
})();
