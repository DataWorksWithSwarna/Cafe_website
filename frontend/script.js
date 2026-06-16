
let translated = false;

function translateCat() {

    if (!translated) {

        document.getElementById("meow1").innerHTML =
            "Welcome to Cozy Claws Café, where every cup of coffee comes with purrs and cuddles.";

        document.getElementById("meow2").innerHTML =
            "Our café is a cozy space filled with playful cats, warm drinks, and relaxing vibes.";

        document.getElementById("meow3").innerHTML =
            "We are sure you will love spending time here with our furry little friends!";

        translated = true;

    } else {

        document.getElementById("meow1").innerHTML =
            "Meow meow meowmeow meowmeowmeowmeow meowmeow.";

        document.getElementById("meow2").innerHTML =
            "Meow meow meowmeow meowmeowmeowmeow meowmeow.";

        document.getElementById("meow3").innerHTML =
            "Meow meow meowmeow meowmeowmeowmeow meowmeow.";

        translated = false;
    }
}

function increaseLike(button) {
    const likeCountSpan = button.querySelector(".like-count");
    let count = parseInt(likeCountSpan.textContent) || 0;
    count++;
    likeCountSpan.textContent = count;
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* Resgistrations */
const form =
    document.getElementById('registrationForm');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const registrationData = {

        name:
            document.getElementById('name').value,

        email:
            document.getElementById('email').value,

        phone:
            document.getElementById('phone').value,

        event_id:
            document.getElementById('eventSelect').value
    };

    console.log(registrationData);

    try {

        const response = await fetch(
            'http://localhost:5000/register',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(
                    registrationData
                )
            }
        );

        const data = await response.json();

        console.log(data);

        if (data.success) {

            alert(
                'Successfully Registered!'
            );

            form.reset();

        } else {

            alert(
                'Registration failed'
            );

        }

    } catch (error) {

        console.error(error);

        alert(
            'Server error'
        );

    }

});

/* EVENTS */
async function loadEvents() {

    try {

        const response = await fetch('http://localhost:5000/events');

        const events = await response.json();

        const container = document.getElementById('events-container');

        container.innerHTML = '';

        events.forEach(event => {

            const card = document.createElement('div');

            card.classList.add('event-card');

            card.innerHTML = `
                <img src="${event.image_url}" alt="${event.title}" class="event-image">

                <div class="event-content">

                    <h2>${event.title}</h2>

                    <p>${event.description}</p>

                    <p class="event-date">
                        ${event.event_date}
                    </p>

                </div>
            `;

            container.appendChild(card);

        });

    } catch (error) {

        console.error('Error loading events:', error);

    }

}

loadEvents();

/* Dropdown */
async function loadEventDropdown() {

    try {

        const response = await fetch(
            'http://localhost:5000/events'
        );

        const events = await response.json();

        const select =
            document.getElementById('eventSelect');

        events.forEach(event => {

            const option =
                document.createElement('option');

            option.value = event.id;

            option.textContent =
                event.title;

            select.appendChild(option);

        });

    } catch (error) {

        console.error(
            'Error loading dropdown:',
            error
        );

    }

}

loadEventDropdown();

/* Try Registration 
const form =
    document.getElementById(
        'registrationForm'
    );

form.addEventListener(
    'submit',
    async (e) => {

        e.preventDefault();

        alert("Button clicked!");

    }
); */