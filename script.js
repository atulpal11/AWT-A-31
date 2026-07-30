const form = document.getElementById("goalForm");
form.addEventListener("submit", function(e){
   e.preventDefault();
   let name = document.getElementById("name").value;
   let roll = document.getElementById("roll").value;
   if(name=="" || roll==""){
       alert("Fill all fields");
       return;
   }
   let html = document.querySelectorAll(".html:checked").length * 10;
   let css = document.querySelectorAll(".css:checked").length * 10;
   let js = document.querySelectorAll(".js:checked").length * 10;
   let total = html + css + js;
   let status;
   if(total>=70)
       status="Excellent";
   else if(total>=40)
       status="Good";
   else
       status="Needs Practice";
   document.getElementById("output").innerHTML = `
       <h3>Progress Report</h3>
       Name : ${name}<br>
       Roll : ${roll}<br><br>
       HTML : ${html}%<br>
       CSS : ${css}%<br>
       JavaScript : ${js}%<br><br>
       Overall : ${total}%<br>
       Status : ${status}
   `;
});