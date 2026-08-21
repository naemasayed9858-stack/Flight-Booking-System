fetch('../data.json').then(response=>response.json()).then(data=>{
const destinations=data.destinations
const offers=data.offers

const offersContainer=document.getElementsByClassName('offers-container')[0]

 function renderOffers(offers) {
    offersContainer.innerHTML=''
    for (const offer of offers) {
        const img=offer.image
        const off=offer.discountPercent
        const title=offer.title
        const description=offer.description
        const destinationIds=offer.destinationIds
        const validUntil=offer.validUntil
        const tagsHTML=destinationIds.map(tag=>`<div class="destination-tag">${destinations[tag].name}</div>`).join('')
       const offerCard=document.createElement('div')
       offerCard.classList.add('offer-card','col-12','col-md-4')
    
       offerCard.innerHTML=`
         <div class="image-container p-0">
            <span class="off">${off}% OFF</span>
            <img src="${img}">
        </div>

        <div class="body">
         <h6 class="card-title">${title}</h6>
         <p class="card-description">${description}</p>
         <div class="tags">
            ${tagsHTML}
         </div>
         <hr>
         <div class="cta">
            <div class="valid-until">
                <p  class="m-0">Valid Until</p>
                <h6>${validUntil}</h6>
            </div>
            <button class="offer-details" onclick="viewOfferFlights(${offer.id})">Explore Offer</button>
         </div>
         </div>
       
       `
offersContainer.appendChild(offerCard);
        
    }

     
    
 }
 renderOffers(offers)
function viewOfferFlights(offerID){
    window.location.href=`offer-flights.html?id=${offerID}`
}

window.viewOfferFlights=viewOfferFlights;



}).catch(error=>{
    console.log("ERror fetching offers",error)
})