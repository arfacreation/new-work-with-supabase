let api="https://egxzgvmxifwbpwyethrl.supabase.co"
let key ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVneHpndm14aWZ3YnB3eWV0aHJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NTM0MTksImV4cCI6MjA3OTIyOTQxOX0.mNbP7jEzd-gUxEJFdQhtKOvqVqIgl4Upzz_PXZ1gdnQ"
let client =supabase.createClient(api,key) 

document.getElementById('submitBtn').addEventListener('click',async  () => {
    let name = document.getElementById('name').value;
    let age = document.getElementById('age').value;
    let mood = document.getElementById('mood').value;
    let color  = document.getElementById('color').value;
    let show = document.getElementById("show")
    let hide = document.getElementsByClassName("container")[0]
  let checkboxes = document.querySelectorAll('#hobbiesGroup input[type="checkbox"]')
  let selected = [];
  checkboxes.forEach(box => {
    if (box.checked) {
      selected.push(box.value);
    }
      });
     
hide.style.display="none"
show.innerHTML=`
<div class="div">
    <h2><b>Name: </b>${name}</h2>
    <h4><b>Age: </b>${age}</h4>
    <p><b>Mood: </b>${mood}</p>
    <p><b>Hoobies $ fav color: </b>Her favorite color is ${color} and her hoobies or we can say interests is ${selected}</p>
<button  id="sho">Show the form</button>
    </div>
`
  let sho = document.getElementById("sho")
sho.addEventListener("click" , ()=>{
     show.style.display = "none";  
hide.style.display="block"
})
 const { error } = await client
  .from('data')
  .insert({ 
    name:name,
    color:color,
    age:age,
    mood:mood,
    selected:selected
   })
  })

  let old = document.getElementById("oldy");
old.addEventListener("click", async () => {
 const { data, error } = await client
  .from('data')
  .select()
    localStorage.setItem("oldData", JSON.stringify(data));
    window.location.href = "old.html";
});
