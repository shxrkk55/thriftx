document.addEventListener("DOcontentloaded",()=>{
    document.querySelectorAll("[data-include]").forEach(async(el)=>{
        const file =el.getAttribute("data_include");
        const response=await fetch(file);
        if(response.ok){
            el.innerHTML=await response.text();
        }else(
            el.innerHTML="<p>gagal memuat"+file+"</p>";
        )
    });
});