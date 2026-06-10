let events = [
    {
        name: "Tech Conference",
        date: "2026-07-15",
        description: "Latest technology trends."
    },
    {
        name: "Music Festival",
        date: "2026-05-01",
        description: "Live performances."
    },
    {
        name: "Sports Day",
        date: "2026-08-20",
        description: "Annual sports competition."
    }
];

const eventList = document.getElementById("eventList");
const form = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const search = document.getElementById("search");

function displayEvents(filteredEvents = events){

    eventList.innerHTML = "";

    filteredEvents.forEach((event,index)=>{

        const today = new Date();
        const eventDate = new Date(event.date);

        const card = document.createElement("div");
        card.classList.add("event-card");

        if(eventDate < today){
            card.classList.add("past");
        }else{
            card.classList.add("upcoming");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${index})">
                Delete
            </button>
        `;

        eventList.appendChild(card);
    });
}

function deleteEvent(index){
    events.splice(index,1);
    displayEvents();
}

form.addEventListener("submit",function(e){

    e.preventDefault();

    const name = document.getElementById("eventName").value;
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value;

    if(name === "" || date === "" || description === ""){
        warning.textContent = "Please fill all fields.";
        return;
    }

    warning.textContent = "";

    events.push({
        name,
        date,
        description
    });

    events.sort((a,b)=>new Date(a.date)-new Date(b.date));

    displayEvents();

    form.reset();
});

search.addEventListener("keyup",()=>{

    const value = search.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.date.includes(value)
    );

    displayEvents(filtered);
});

events.sort((a,b)=>new Date(a.date)-new Date(b.date));
displayEvents();