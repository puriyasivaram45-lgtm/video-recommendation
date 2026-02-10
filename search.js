function levenshtein(a, b) {
  const matrix = Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>(i===0?j:j===0?i:0)));
  for(let i=1;i<=a.length;i++){
    for(let j=1;j<=b.length;j++){
      if(a[i-1]===b[j-1]) matrix[i][j]=matrix[i-1][j-1];
      else matrix[i][j]=Math.min(matrix[i-1][j]+1,matrix[i][j-1]+1,matrix[i-1][j-1]+1);
    }
  }
  return matrix[a.length][b.length];
}

// Suggest correct spelling
function getSuggestion(query){
  let suggestion="";
  let minDistance=Infinity;
  videos.forEach(v=>{
    v.tags.forEach(tag=>{
      const dist=levenshtein(tag,query.toLowerCase());
      if(dist<minDistance){
        minDistance=dist;
        suggestion=tag;
      }
    });
  });
  return suggestion;
}

// Redirect to results page
function searchRedirect(){
  const query=document.getElementById("searchInput").value.trim();
  if(query!==""){
    localStorage.setItem("searchQuery",query);
    const suggestion=getSuggestion(query);
    if(suggestion && suggestion.toLowerCase()!==query.toLowerCase()) localStorage.setItem("suggestion",suggestion);
    else localStorage.removeItem("suggestion");
    window.location.href="results.html";
  }
  return false;
}

// Show suggestion while typing
const searchInput=document.getElementById("searchInput");
const suggestionEl=document.getElementById("suggestion");
if(searchInput){
  searchInput.addEventListener("input",()=>{
    const query=searchInput.value.trim();
    if(query){
      const suggestion=getSuggestion(query);
      suggestionEl.textContent=suggestion && suggestion.toLowerCase()!==query.toLowerCase()?`Did you mean: ${suggestion}`:"";
    } else suggestionEl.textContent="";
  });
}

// Form submit
const form=document.getElementById("searchForm");
if(form) form.addEventListener("submit",function(e){ e.preventDefault(); searchRedirect(); });

// Display results on results.html
window.onload=function(){
  const container=document.getElementById("resultsContainer");
  if(!container) return;
  const query=(localStorage.getItem("searchQuery")||"").toLowerCase();
  const suggestion=localStorage.getItem("suggestion");

  let matches=videos.filter(v=>
    v.title.toLowerCase().includes(query) || v.tags.some(tag=>tag.includes(query))
  );

  // If no matches, use suggestion
  if(matches.length===0 && suggestion) matches=videos.filter(v=>v.tags.includes(suggestion));

  if(matches.length===0) container.innerHTML="<p>No results found.</p>";
  else{
    container.innerHTML="";
    matches.forEach(v=>{
      const card=document.createElement("div");
      card.className="video-card";
      card.innerHTML=`
        <a href="${v.link}" target="_blank">
          <img src="${v.thumbnail}" alt="${v.title}">
          <p>${v.title}</p>
        </a>
      `;
      container.appendChild(card);
    });
  }
};
