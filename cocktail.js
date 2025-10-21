//const input = document.querySelector('#Search')
//const submitButton = document.querySelector('#submit')
//const apiEndpoint = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s='

//submitButton.addEventListener('click', (e)=> {
  //  e.preventDefault()
    //const query = input.value
    //fetch(apiEndpoint + query)
    //.then((resp) => {
      //  return resp.json();
    //})
    //.then((data) => {
      //  console.log(data);
    //})

//});


const apiEndpoint = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s='
const submitButton = document.querySelector('#submit')
const input = document.querySelector('#Search')
const container = document.querySelector('.hero')

const fetchCocktail = (e) => {
    e.preventDefault()
    let query = input.value 
    container.innerHTML = ''
   if (query === '') {
    let query = 'a'
     fetch(apiEndpoint + query)
    .then((resp)=>{
        return resp.json()
    })
    .then((data)=>{
        const drinks = data.drinks
        for (let index = 0; index < drinks.length; index++) {
            let singleDrink = drinks[index];
            console.log(singleDrink);
            const article = document.createElement('article')
            article.innerHTML =`<div class="image"> 
                        <img src="${singleDrink.strDrinkThumb}" />
                    </div>
                    <div class="all">
                        <h3>${singleDrink.strDrink}</h3>
                       <div class="cate">
                           <span>category:</span>  <span>${singleDrink.strCategory}</span>
                       </div>
                       <div class="cate">
                           <span>Serving Glass:</span> <span>${singleDrink.strGlass}</span>
                       </div>   
                       <button class="btn">
                         <a href="details.html">More Details</a>
                      </button>
                    <div>

                      `

        container.appendChild(article)
        input.value = ''
    }
})
   } else {
     fetch(apiEndpoint + query)
    .then((resp)=>{
        return resp.json()
    })
    .then((data)=>{
        const drinks = data.drinks
        for (let index = 0; index < drinks.length; index++) {
            let singleDrink = drinks[index];
            console.log(singleDrink);
            const article = document.createElement('article')
            article.innerHTML =`<div class="image"> 
                        <img src="${singleDrink.strDrinkThumb}" />
                    </div>
                    <div class="all">
                        <h3>${singleDrink.strDrink}</h3>
                       <div class="cate">
                           <span>category:</span>  <span>${singleDrink.strCategory}</span>
                       </div>
                       <div class="cate">
                           <span>Serving Glass:</span> <span>${singleDrink.strGlass}</span>
                       </div>   
                       <button class="btn">
                         <a href="details.html">More Details</a>
                      </button>
                    <div>

                      `

        container.appendChild(article)
        input.value = ''
    }
})
   }
}

submitButton.addEventListener('click', fetchCocktail)
window.addEventListener('load', fetchCocktail)