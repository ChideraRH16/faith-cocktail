const searchByNameUrl = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s='
const container = document.querySelector('.hero')
const input = document.querySelector('#Search')
const button = document.getElementById('submit')


window.addEventListener('load', getData);

button.addEventListener('click', getData)

 function getData(e){
    e.preventDefault()
    let inputValue = input.value 
    console.log(inputValue);

     container.innerHTML = ''
    //fetch
    if (inputValue) {
      fetch(`${searchByNameUrl}${inputValue}`)
    .then(
       // resp => console.log(resp)
       resp =>{
         if(resp.ok === true ) {
             return resp.json()
         }
         else{
             console.log('the API is BAD');
         }
       }
    )
    .then(
      data=>{
      //console.log(data.drinks);
      let drinks = data.drinks
      const container = document.querySelector('.hero')
       for (let index = 0; index < drinks.length; index++) {
             console.log(drinks[index]);
           let singleDrinks = drinks[index];
           const article = document.createElement('article')
             article.innerHTML =`
               <div class="image"> 
                   <img src="${singleDrinks.strDrinkThumb}" />
               </div> 
               <div class="all">
                  <h3> ${singleDrinks.strDrink}</h3>
                  <div class="cate">
                       <span>Category:</span> <span>${singleDrinks.strCategory}</span>
                   </div>
                    <div class="cate">
                       <span>Serving Glass:</span> <span>${singleDrinks.strGlass}</span>
                   </div>
                   <button>
                     <a href="details.html">More Details</a>
                    </button>
               <div>
  
            `
            container.appendChild(article)      
              }   
            }
        )
    input.Value = ' '
    
    
   }
   else{
    inputValue = 'a'
   fetch(`${searchByNameUrl}${inputValue}`)
   .then(
      // resp => console.log(resp)
      resp =>{
        if(resp.ok === true ) {
           return resp.json()
       }
       else{
           console.log('the API is BAD');
        }
      }
     )
     .then(
      data=>{
       console.log(data.drinks);
       let drinks = data.drinks
       const container = document.querySelector('.hero')
        for (let index = 0; index < drinks.length; index++) {
              console.log(drinks[index]);
            let singleDrinks = drinks[index];
            const article = document.createElement('article')
              article.innerHTML =`
               <div class="image"> 
                    <img src="${singleDrinks.strDrinkThumb}" />
                </div> 
                <div class="all">
                   <h3> ${singleDrinks.strDrink}</h3>
                   <div class="cate">
                        <span>category:</span> <span>${singleDrinks.strCategory}</span>
                    </div>
                     <div class="cate">
                        <span>Serving Glass:</span> <span>${singleDrinks.strGlass}</span>
                    </div>
                    <button >
                      <a href="details">More Details</a>
                    </button>
                <div>
             `
             container.appendChild(article)      
            }   
         }
     )

    input.Value = ' '
     
  }
}
    

   
 
 
 



const singleDrinkUrl = 'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i='
const singleContainer = document.getElementById('sect')

container.addEventListener('click', function (e) {
  if (e.target.classlist.contains('btn')) {
    e.preventDefault()
    fetch(`${singleDrinkUrl}11007`)
    .then(
      resp =>{
        if (resp.ok === true) {
          return resp.json()
        }
      }
    )
    .then(
      data => {
        const result = data.drinks[0]
        console.log(result);

        const div = document.querySelector('main')
        div.innerHTML = `
        <h3>{Affair}</h3>
         <section class="sect">
            <!--<h3>{Affair}</h3>
            <div class="sect1">
                <div class="image">
                    <img src="${result.strDrinkThumb}">
                </div>
                <div class="content">
                    <div class="para">
                        <span>category:</span> <span>${result.strCategory}</span>
                    </div>
                    <div class="para">
                        <span>Glass:</span> <span>${result.strGlass}</span>
                    </div>
                    <div class="para">
                        <span>Instruction:</span>  <span>${result.strInstruction}</span>
                    </div>
                </div>
            </div>
            <button>
                <a href="index.html">Back</a>
            </button>-->
        `
        
      }
    )
    //console.log('hello');
    
  }
  singleContainer.appendChild(sect1)
})