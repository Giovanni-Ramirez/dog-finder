const dogURL = 'https://api.thedogapi.com/v1/breeds'
const myApiKey = 'live_kEflUyQ1wWwGMCI48v8flGkgYTg9idM5SdLGCo6bhzCRfumeCV9jQbx5qOxjGDcc'

const dogList = document.querySelector('.dog-list');
let dogCurrentList = {};

async function listBreeds() {
    try {
        const response = await fetch(dogURL, {
            method: 'GET',
            headers: {
                "x-api-key": myApiKey
            }
        });
        const dogData = await response.json();
        const random50Dogs = dogData.sort(() => 0.5 - Math.random()).slice(0, 50);
        dogCurrentList = random50Dogs;
        console.log(dogCurrentList);
        dogList.innerHTML = random50Dogs.map((dog) => postDogTags(dog)).join('');
        // innerDogList(random50Dogs);
    } catch (error) {
        console.error('fetch error', error);
    }
}

function innerDogList(list) {
    dogList.innerHTML = list.map((dog) => postDogTags(dog)).join('');
}


function postDogTags(dog) {
    return `<div class="dog-card">
                <div class="dog__img-container">
                    <object class="dog__img" data="https://cdn2.thedogapi.com/images/${dog.reference_image_id}_1280.jpg" type=“image/jpeg”>
                        <img class="dog__img" src="https://cdn2.thedogapi.com/images/${dog.reference_image_id}.jpg" alt="">
                    </object>
                </div>
                <h2 class="dog__info--name text-border">${dog.name}</h2>
                <div class="dog__info">
                    <div class="dog__info--tag">
                        <div class="dog__info--row">
                            <h3>Height:</h3>
                            <h3>${dog.height.imperial} inch</h3>
                        </div>
                        <div class="dog__info--row">
                            <h3>Weigth:</h3>
                            <h3>${dog.weight.imperial} lbs</h3>
                        </div>
                        <div class="dog__info--row">
                            <h3>Life Span:</h3>
                            <h3>${dog.life_span} years</h3>
                        </div>
                    </div>
                </div>
            </div>`
}

// making a function to reorganize the list and then repost it to the screen
function sortDogList(event) {
    const sortVal = event.target.value;
    console.log(sortVal);
    if (sortVal === 'size-small-to-large') {        
        dogCurrentList.sort((a, b) => parseFloat(a.height.metric.replace(/\D/g, "").slice(-2)) - parseFloat(b.height.metric.replace(/\D/g, "").slice(-2)));
        dogList.innerHTML = dogCurrentList.map((dog) => postDogTags(dog)).join('');
    } else if (sortVal === 'size-large-to-small') {
        dogCurrentList.sort((a, b) => parseFloat(b.height.metric.replace(/\D/g, "").slice(-2)) - parseFloat(a.height.metric.replace(/\D/g, "").slice(-2)));
        dogList.innerHTML = dogCurrentList.map((dog) => postDogTags(dog)).join('');
    }
}

// TESTING AREA
const singleDogSearch = `https://api.thedogapi.com/v1/images/3`
async function dogInfoFetch() {
    try {
        const response = await fetch(singleDogSearch, {
            method: 'GET',
            headers: {
                "x-api-key": myApiKey
            }
        });
        const dogData = await response.json();
        console.log(dogData);
        
        // const random50Dogs = dogData.sort(() => 0.5 - Math.random()).slice(0, 50);
        // dogCurrentList = random50Dogs;
        // console.log(dogCurrentList);
        // dogList.innerHTML = random50Dogs.map((dog) => postDogTags(dog)).join('');
        // innerDogList(random50Dogs);
    } catch (error) {
        console.error('fetch error', error);
    }
}