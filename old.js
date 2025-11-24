let show = document.getElementById("showold");
let data = JSON.parse(localStorage.getItem("oldData"));
data.forEach(data => {
    show.innerHTML += `
    <div>
        <h2><b>Name:</b> ${data.name}</h2>
        <h4><b>Age:</b> ${data.age}</h4>
        <p><b>Mood:</b> ${data.mood}</p>
        <p><b>Fav Color & Hobbies:</b> ${data.color} — ${data.selected}</p>
    </div>
    `;
});