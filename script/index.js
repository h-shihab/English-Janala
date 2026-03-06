const createElements = (arr) =>{
     const htmlElements =arr.map(el => `<span class= "btn">${el}</span>`);
     return(htmlElements.join(" "));
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) =>{
    if(status == true){
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("level-container").classList.add("hidden")
    }
    else{
        document.getElementById("spinner").classList.add("hidden")
        document.getElementById("level-container").classList.remove("hidden")
    }
}

const loadLessons = () =>{
  fetch("https://openapi.programming-hero.com/api/levels/all")
   .then((res) => res.json())
  .then((data) => displayLessons(data.data))
};

const loadWordDetails = async(id) =>{
         const url = `https://openapi.programming-hero.com/api/word/${id}`;
       
         const res = await fetch(url);
         const details = await res.json();
         displayWordDetails(details.data);
}


// {word: 'Eager',
//      meaning: 'আগ্রহী',
//       pronunciation: 'ইগার'
//       , level: 1, 
//       sentence: 'The kids were eager to open their gifts.', …}

const displayWordDetails = (word) =>{
console.log(word);

const detailsBox =document.getElementById("details-container");
detailsBox.innerHTML =`
 <div class="">
                <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines">

                </i> :${word. pronunciation})</h2>
            </div>
            <div  class="">

                <h2 class="text-2xl font-bold">Meaning</h2>
                <p>${word.meaning}</p>
            </div>
            <div class="">

                <h2 class="text-2xl font-bold">Example</h2>
                <p>${word.sentence}</p>
            </div>
            <div  class="">
                <h2 class="text-2xl font-bold">সমার্থক শব্দ গুলো</h2>
               
                <div  class=""> ${createElements(word.synonyms)}</div>
            </div>

`;
document.getElementById("word_modal").showModal()
}

//remove funtion
const removeActive = () => {
  const lessonaButton =  document.querySelectorAll(".lesson-btn");
//   console.log(lessonaButton);
lessonaButton.forEach((btn) => btn.classList.remove("active"))
}

const levelWord = (id) =>{
manageSpinner(true)
 const url = `https://openapi.programming-hero.com/api/level/${id}`;
 fetch(url)
 .then((topic) => topic.json())
 .then((inform) => {
    const clickBtn = document.getElementById(`lesson-btn-${id}`)
   removeActive();// remove active card
    clickBtn.classList.add("active")//add active card
    displayLevelWord(inform.data)

 });
}

// "id": 4,
// "level": 5,
// "word": "Diligent",
// "meaning": "পরিশ্রমী",
// "pronunciation": "ডিলিজেন্ট"

const displayLevelWord = (words) =>{

    const loadLevelWord = document.getElementById("card-container");
loadLevelWord.innerText = "";
if(words.length === 0){
        loadLevelWord.innerHTML = `
        <div class="inside-div col-span-full space-y-4">
    <img class="mx-auto" src="assets/alert-error.png" alt="">
    <p class="text-center hind-siliguri-light font-medium">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
    <h3 class="text-center hind-siliguri-light font-bold text-3xl">নেক্সট Lesson এ যান</h3>
  </div>
        `;   
        manageSpinner(false)
        return; 
        }
    words.forEach(word => {

        
        const card = document.createElement("div");
        card.innerHTML = `
         <div class="bg-white p-10 rounded-sm shadow-md text-center space-y-4 gap-4" >
    <h1 class="font-bold">${word.word ? word.word: "shobdo fawa jay ni"}</h1>
    <p class="font-semibold">Meaning /Pronounciation</p>
    <p class="font-bold">${word.meaning ? word.meaning: "ortho fawa jay ni"}/ ${word.pronunciation ? word.pronunciation: "no pronunciation"}</p>

    <div class="flex justify-between items-center">
        <button onclick="loadWordDetails(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
        <button onclick ="pronounceWord('${word.word}')" class="btn  bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
    </div>
   </div>
        `
        loadLevelWord.append(card)
    });
    manageSpinner(false)
    // console.log(words);
}

const displayLessons = (lessons) =>{
        //step-1: get the container and empty it
  const levelContainer =  document.getElementById("level-container");
   levelContainer.innerText = "";
for(const lesson of lessons){


    //step-2: create a div
   const btnDiv = document.createElement("div");

   btnDiv.innerHTML = `
     <button id ="lesson-btn-${lesson.level_no}" onclick ="levelWord(${lesson.level_no})" 
      href="" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i>Learn - ${lesson.level_no}</button>
   `
 
    //step-3: append child
    levelContainer.append(btnDiv);
}

}

loadLessons()


document.getElementById("btn-search").addEventListener("click", () =>{
    removeActive()
    const input = document.getElementById("input-search");
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue);

    fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
        const allWords = data.data;
        console.log(allWords);

        const filterWords = allWords.filter((word) =>
            word.word.toLowerCase().includes(searchValue)
        );
      displayLevelWord(filterWords)
    })
})