const loadLessons = () =>{
  fetch("https://openapi.programming-hero.com/api/levels/all")
   .then((res) => res.json())
  .then((data) => displayLessons(data.data))
};

const loadWordDetails = async(id) =>{
         const url = `https://openapi.programming-hero.com/api/word/${id}`;
       
         const res = await fetch(url);
         const details = await res.json();
         console.log(details);
}
//remove funtion
const removeActive = () => {
  const lessonaButton =  document.querySelectorAll(".lesson-btn");
//   console.log(lessonaButton);
lessonaButton.forEach((btn) => btn.classList.remove("active"))
}

const levelWord = (id) =>{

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
        <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
    </div>
   </div>
        `
        loadLevelWord.append(card)
    });
    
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