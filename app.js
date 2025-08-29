let count =0;

const loadItems = () => {
    fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=cocktail')
    .then(res => res.json())
    .then(data => display(data.drinks))
    
}

const display =(items) => {
    const itemContainer = document.getElementById("item-container");
    
    items.forEach(element => {
        const div = document.createElement("div");
        div.classList.add("col-lg-3", "col-md-6", "col-sm-12", "mb-4")

        div.innerHTML =`
        <div class="card" style="width: 18rem;">
        <img src="${element.strDrinkThumb}" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${element.strDrink}</h5>
        </div>
        <ul class="list-group list-group-flush">
          <li class="list-group-item">Category: ${element.strCategory}</li>
          <li class="list-group-item">Instructions : ${element.strInstructions.slice(0,15)}...</li>
        </ul>
        <div class="card-body">
        <button class="btn btn-outline-primary me-2 cart-btn" >Add To Cart</button>
        <button class="btn btn-outline-success details-btn ">Details</button>
        </div>
      </div>
        `
        itemContainer.appendChild(div);

        const cartBtn = div.querySelector('.cart-btn');
        cartBtn.addEventListener('click', () => addToCart(element));

        const details = div.querySelector('.details-btn');
        details.addEventListener('click' , () => showDetails(element));
    });
}

const addToCart =(element) => {
    const cartContainer = document.getElementById("cart-container");
    count += 1;
    document.getElementById("count").innerHTML =`${count}`;
    const div = document.createElement("div");
    div.classList.add("single-product","p-3","w-100",)
    div.innerHTML =`
      <div class="d-flex justify-content-center ">
        <h3 class="mt-4 m-2">${count}</h3>
        <img class="img-in-cart m-auto" src="${element.strDrinkThumb}" class="card-img-top" alt="..."> 
        <h4 class="mt-4">${element.strDrink} </h4>
      </div>

    `;
    if(count > 7) {
      alert("you have reached your max limit ")
    }
    cartContainer.appendChild(div);
}

const showDetails = (element) => {
  console.log(element);
  const modalBody = document.getElementById("modal-body");
  modalBody.innerHTML = `
    <img src="${element.strDrinkThumb}" class="img-fluid mb-3" alt="drink">
    <h4>Details</h4>
    <p><strong>Category:</strong> ${element.strCategory}</p>
    <span>Alcoholic:</span>
    <h5 style="display: inline;">${element.strAlcoholic}</h5></br>
    <p><strong>Instructions:</strong> ${element.strInstructions}</p>
  `;

  document.getElementById("dink-name").innerHTML=`${element.strDrink}`
  const myModal = new bootstrap.Modal(document.getElementById('detailsModal'));
  myModal.show();
}

const search = (event) => {
  event.preventDefault();
  const inputValue = document.getElementById("input-value").value;
  searchItems(inputValue)
  document.getElementById("input-value").value ="";
}

const searchItems = (items) => {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${items}`)
  .then(res => res.json())
  .then(data => {
      if(data.drinks) {
          afterSearch(data.drinks);
      } else {
          const itemContainer = document.getElementById("item-container");
          itemContainer.innerHTML = `<h1 class="text-center mt-5 d"> "404 Not Found" </h1>`;
          document.getElementById("cart-container").innerHTML="";
      }
  })
  .catch(err => console.log(err));

}

const afterSearch = (item) => {
  const itemContainer = document.getElementById("item-container");
  itemContainer.innerHTML="";
    
  item.forEach(element => {
      const div = document.createElement("div");
      div.classList.add("col-lg-3", "col-md-6", "col-sm-12", "mb-4")

      div.innerHTML =`
      <div class="card" style="width: 18rem;">
      <img src="${element.strDrinkThumb}" class="card-img-top" alt="...">
      <div class="card-body">
        <h5 class="card-title">${element.strDrink}</h5>
      </div>
      <ul class="list-group list-group-flush">
        <li class="list-group-item">Category: ${element.strCategory}</li>
        <li class="list-group-item">Instructions : ${element.strInstructions.slice(0,15)}...</li>
      </ul>
      <div class="card-body">
      <button class="btn btn-outline-primary me-2 cart-btn" >Add To Cart</button>
      <button class="btn btn-outline-success details-btn ">Details</button>
      </div>
    </div>
      `
      itemContainer.appendChild(div);
      const cartBtn = div.querySelector('.cart-btn');
        cartBtn.addEventListener('click', () => addToCart(element));

      const details = div.querySelector('.details-btn');
      details.addEventListener('click' , () => showDetails(element));

    
    });   
}

loadItems();


