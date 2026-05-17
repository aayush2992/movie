const debounce = (func, delay) => {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};


const menulist = ["Movies", "Tv shows", "suggest me"];

const menu = document.getElementById("list");
menu.innerHTML = "";
menulist.forEach(item => {
  menu.innerHTML += `<li class="cursor-pointer">${item}</li>`;
});



fetch("https://api.tvmaze.com/shows")
  .then(res => res.json())
  .then(data => {

    const content = document.getElementById("movie-showsdetails");
    content.innerHTML = "";
 data.forEach(show => {
content.innerHTML += `
  <div onclick="openSingle(${show.id})" 
       class="bg-gray-700 p-4 rounded-lg mt-10 cursor-pointer">
    <img class="w-full h-60 object-cover rounded-md"
      src="${show.image?.medium || 'https://placehold.co/300x400'}">
    <div class="text-white font-medium mt-2">${show.name}</div>
  </div>
`;

    });
  })
  .catch(err => console.log(err));
 

const input = document.getElementById("searchinput");

input.addEventListener("keyup", debounce(function () {
  const value = input.value;

  if (value.length === 0) return;

  fetch(`https://api.tvmaze.com/singlesearch/shows?q=${value}`)
    .then(res => res.json())
    .then(show => {
      const content = document.getElementById("movie-showsdetails");
      content.innerHTML = `
        <div onclick="openSingle(${show.id})"
             class="bg-gray-700 p-4 rounded-lg mt-10 cursor-pointer">
            <img class="w-full h-60 object-cover rounded-md"
             src="${show.image?.medium || 'https://placehold.co/300x400'}">
            <div class="text-white font-medium mt-2">${show.name}</div>
        </div>
      `;
    })
    .catch(err => console.log(err));
}, 600)); 


function openSingle(id) {
  window.location.href = `single.html?id=${id}`;
}
