(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  function reveal(){
    var els=$$(".r");
    if(reduce||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)} });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }

  function header(){
    var h=$(".hd");
    if(!h) return;
    var on=function(){h.classList.toggle("scrolled",window.scrollY>20)};
    on(); addEventListener("scroll",on,{passive:true});
  }

  function menu(){
    var b=$(".bg"), m=$(".mnav");
    if(!b||!m) return;
    b.addEventListener("click",function(){
      var open=m.classList.toggle("on");
      b.setAttribute("aria-expanded",open?"true":"false");
      document.body.style.overflow=open?"hidden":"";
    });
    $$("a",m).forEach(function(a){a.addEventListener("click",function(){m.classList.remove("on");document.body.style.overflow=""})});
  }

  function forms(){
    $$("form[data-wa]").forEach(function(f){
      f.addEventListener("submit",function(e){
        e.preventDefault();
        var num=f.getAttribute("data-wa");
        var val=function(n){var el=f.querySelector("[name="+n+"]");return el?String(el.value||"").trim():""};
        var lines=["Заявка с сайта — ВТС-Груз, самосвал"];
        if(val("name")) lines.push("Имя: "+val("name"));
        if(val("phone")) lines.push("Телефон: "+val("phone"));
        if(val("cargo")) lines.push("Груз: "+val("cargo"));
        if(val("tons")) lines.push("Объём, тонн: "+val("tons"));
        if(val("from")) lines.push("Откуда: "+val("from"));
        if(val("to")) lines.push("Куда: "+val("to"));
        if(val("when")) lines.push("Когда: "+val("when"));
        if(val("msg")) lines.push("Комментарий: "+val("msg"));
        var url="https://wa.me/"+num+"?text="+encodeURIComponent(lines.join("\n"));
        window.open(url,"_blank","noopener");
        var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
      });
    });
  }


  function trips(){
    var t=$("#tTons"); if(!t) return;
    var CAP=3;
    var upd=function(){
      var v=parseFloat(String(t.value).replace(",","."));
      var sum=$("#tSum"), det=$("#tDet");
      if(!isFinite(v)||v<=0){ sum.innerHTML="—"; det.textContent="Введите тоннаж, и покажу минимальное число рейсов при грузоподъёмности от 3 тонн."; return; }
      var n=Math.ceil(v/CAP-1e-9);
      sum.innerHTML=n+" <small>"+(n===1?"рейс":(n<5?"рейса":"рейсов"))+"</small>";
      det.textContent="При грузоподъёмности от 3 тонн: "+v.toString().replace(".",",")+" т ÷ 3 т = "+n+" "+(n===1?"рейс":"рейса")+". Точную машину и объём под ваш груз подтверждаем по телефону.";
    };
    t.addEventListener("input",upd); upd();
  }
  function anchors(){
    $$('a[href^="#"]').forEach(function(a){
      a.addEventListener("click",function(e){
        var id=a.getAttribute("href");
        if(id.length<2) return;
        var t=document.getElementById(id.slice(1));
        if(!t) return;
        e.preventDefault();
        t.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"});
      });
    });
  }

  function nav(){
    var here=location.pathname.split("/").pop()||"index.html";
    $$(".nav a").forEach(function(a){
      var href=a.getAttribute("href");
      if(href===here) a.classList.add("on");
    });
  }

  document.addEventListener("DOMContentLoaded",function(){
    reveal();header();menu();forms();anchors();nav();trips();
  });
})();
