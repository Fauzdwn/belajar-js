const listBerita = [{judul: '1consectetur voluptate ea consectetur mollit', isi: 'nisi deserunt ex nisi dolore exercitation et magna ipsum ad amet sint veniam cillum nostrud nisi dolore ut commodo esse deserunt exercitation velit et sint proident ad reprehenderit pariatur eiusmod velit nostrud aliqua deserunt anim ipsum enim commodo velit amet eiusmod sunt adipisicing quis eiusmod in eiusmod commodo quis culpa'}, {judul: '2consectetur voluptate ea consectetur mollit', isi: 'nisi deserunt ex nisi dolore exercitation et magna ipsum ad amet sint veniam cillum nostrud nisi dolore ut commodo esse deserunt exercitation velit et sint proident ad reprehenderit pariatur eiusmod velit nostrud aliqua deserunt anim ipsum enim commodo velit amet eiusmod sunt adipisicing quis eiusmod in eiusmod commodo quis culpa'}, {judul: '3consectetur voluptate ea consectetur mollit', isi: 'nisi deserunt ex nisi dolore exercitation et magna ipsum ad amet sint veniam cillum nostrud nisi dolore ut commodo esse deserunt exercitation velit et sint proident ad reprehenderit pariatur eiusmod velit nostrud aliqua deserunt anim ipsum enim commodo velit amet eiusmod sunt adipisicing quis eiusmod in eiusmod commodo quis culpa'}];
const inputCari = document.getElementById('input-cari');
inputCari.addEventListener("input",
function(){
  let kataKunci = inputCari.value.toLowerCase();
  const dataBerita = listBerita.filter(function(b){
    return b.judul.toLowerCase().includes(kataKunci);
  });
  renderWeb(dataBerita);
}
);

function renderWeb(dataBerita){
  const wadah = document.getElementById('app');
  let kontenHTML = "";
  for (let i = 0; i < dataBerita.length; i++){
    kontenHTML += `<div class="card mb-4 shadow-sm">
    <div class="card-body">
        <h2 class="card-title text-primary">${dataBerita[i].judul}</h2>
        <p class="card-text text-secondary">${dataBerita[i].isi}</p>
        <button class="btn btn-outline-primary btn-sm">Baca Selengkapnya</button>
    </div>
</div>

`;
  }
  wadah.innerHTML = kontenHTML;
}

renderWeb(listBerita);