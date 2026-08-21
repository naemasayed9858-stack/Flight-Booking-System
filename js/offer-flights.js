const flightsContainer=document.getElementsByClassName('flights-container')[0]
fetch('../data.json').then(response=>response.json()).then(data=>{
    const offers=data.offers
    const Allflights=data.flights
    const airlines=data.airlines
   
        
const param=new URLSearchParams(window.location.search)
const offerID=param.get('id')
const offer=offers.find(offer=>offer.id==offerID)
console.log(offer);

const flightsIDS=offer.flightIds
const flights=Allflights.filter(flight=>{
   return flightsIDS.includes(Number(flight.id))
})
console.log(flights);

for (const flight of flights) {
        const airline=airlines.find(i=>i.id==flight.airlineId)
        const airlineName=airline.name
        const airlineLogo=airline.logo
        const off=offer.discountPercent
        const flightCard= document.createElement('div')
        flightCard.classList.add('flight-card')
        flightCard.innerHTML=`
                        <div class="offer-head d-flex justify-space-between">  
                        <div class="destination-tag">${offer.title}</div>
                        <span class="off">${off}% OFF</span>
                         </div>
                        <div class="up d-flex align-items-center mt-0">
                            <div class="left ">
                            <div class="logo" style="background-image: url(${airlineLogo});"></div>
                            <div class="d-flex flex-column  justify-content-center pt-3 ps-2">
                            <p class="Airline-name m-0">${airlineName}</p>
                            <p class="stops m-0">${flight.stopLabel}</p>
                            </div>
                            </div>
                            <div class="price ms-auto"> <span class="currency">$</span>${flight.price}</div>

                        </div>

                        <div class="down d-flex gap-2 justify-content-between align-items-center mt-3">
                          <div class="d1 ">
                          <div class="start">${flight.departureTime}</div>
                          <div class="from">${flight.from.city}</div>
                          </div>


                          <div class="line">
                              
                          </div>

                          <div class="d2 " style="text-align: center;" >
                          <div class="icon">✈️</div>
                          <div class="duration d-flex gap-2 align-item-center"> 
                <span class="material-symbols-outlined">
                  schedule
                </span>${flight.duration}</div>
                          </div> 

                          <div class="line">
                              
                          </div>


                          <div class="d3">
                          <div class="end">${flight.arrivalTime}</div>
                          <div class="to">${flight.to.city}</div>
                          </div>
                          <button class='view-details' onclick="viewDetails(${flight.id})">View Details</button>
                        

                        </div>
                    </div>
        
        
        
        
        `
        flightsContainer.appendChild(flightCard)
}

 function viewDetails(flightID){
    window.location.href=`../flight-details.html?id=${flightID}`
 }
 window.viewDetails = viewDetails;
}).catch(error=>{
    console.log("Error fetching offer flights",error);
})