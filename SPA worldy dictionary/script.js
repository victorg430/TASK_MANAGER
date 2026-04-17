const form = document.getElementById("search-form");
const input =document.getElementById("search-input");
const resultsContainer = document.getElementById("results-container");
const errorMessage=document.getElementById("error-message");

form.addEventListener("submit",async(e)=>{
    e.preventDefault();
    const query = input.value.trim();
    if(!worldToSearch) return
hiddenELements([resultsContainer,errorMessage]);
resultsContainer.innerHTML="";
await fetchWorldData(worldToSearch);
});

async function fetchWorldData(world){
    const apiUrl ='https://api.dictionaryapi.dev/api/v2/entries/en/'+world;

try{
    const response = await fetch(apiUrl);
    if(!response.ok){
        throw new Error("Word not found");
    }
    const data = await response.json();
    renderWordData(data[0] );
}catch(error){
showError('Oops!We couldn\'t find definitions for ${world}. Please try another world.');
}
    }
function renderWordData(data) {
    const word = data.word;
    const phoneticText=data.phoetic || (data.phonetics.find(p=>p.text)?.text ||"");
   
    let audioUrl="";
    const phoneticWithAudio = data.phonetics.find(p=>p.audio && p.audio.length>0);
    if(phoneticWithAudio){
        audioUrl=phoneticWithAudio.audio;
    }
    const meaningsHtml = data.meanings.map(meaning=>{
        const partOfSpeech='<h3 class="part-of-speech">${meaning.partOfSpeech}</h3>';

        const definitionList= meanings.map(def=>{
            return `<li>${def.definition}</li>`;
        }).join("");

        let synonymsHtml="";
        if(meaning.synonyms.length>0){
            const synonymTags=meaning.synonyms.slice (0,5).map(syn=>'<span class="synonym-tag">/'+syn+'</span>').join("");
            synonymsHtml=`<div class="synonyms"><strong>Synonyms:</strong>${synonymTags}</div>`;
  }
  return `
  <div class="meaning">
    ${partOfSpeech}
    <ul class="definitions">
        ${definitionList}
    </ul>
    ${synonymsHtml}
  </div>
  `;
    }).join("");
    resultsContainer.innerHTML=`
    <div class="word-header">
    <div>
    <h2>${word}</h2>
    <span class="phonetic">${phoneticText}</span>
   </div>
   <button class="audio-button"aria-label="Play pronunciation" onclick="playAudio('${audioUrl}',${world}')">
</button>
</div>
${meaningsHtml}
    `;
}
resultsContainer.classList.remove("hidden");
    

window.playAudio=function(url,word){
    if(!url){
        const audio=new Audio(url);
        audio.play().catch(err=>console.error("Audio playback failed:",err));
    } else{
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang="en-US";
        window.speechSynthesis.speak(utterance);
    }

    }
    function showError(message){
        errorMessage.textContent=message;
        errorMessage.classList.remove("hidden");
    }

function hiddenELements(elements){
    elements.forEach(el=>el.classList.add("hidden"));
}

    
    

        


        