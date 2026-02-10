const videos = [
  // Songs
  {title:"Telugu Songs", link:"https://www.youtube.com/results?search_query=telugu+songs", thumbnail:"https://tse2.mm.bing.net/th/id/OIP.4HSXf6mnfuxIe8VoY8odawHaEK?pid=Api&P=0&h=180", tags:["songs","telugu","music"]},
  {title:"Classic English Songs", link:"https://www.youtube.com/results?search_query=english+songs", thumbnail:"http://www.musicweb-international.com/classrev/2003/July03/English_Song_575926.jpg", tags:["songs","english","music"]},
  {title:"Tamil Songs Hits", link:"https://www.youtube.com/results?search_query=tamil+songs", thumbnail:"https://tse2.mm.bing.net/th/id/OIP.izAtorRAw60_HwnvBvCMUgHaHa?pid=Api&P=0&h=180", tags:["songs","tamil","music"]},
  
  // Movies
  {title:"Telugu Movies", link:"https://www.youtube.com/results?search_query=telugu+movies", thumbnail:"https://tse3.mm.bing.net/th/id/OIP.pD211AN0TARlyoWy7PJuwwHaEH?pid=Api&P=0&h=180", tags:["movies","telugu","film"]},
  {title:"Latest Movie Trailer", link:"https://www.youtube.com/results?search_query=Latest+Movie+Trailer", thumbnail:"https://tse4.mm.bing.net/th/id/OIP.gW7EFRRvysQdTkGZ68minwHaEK?pid=Api&P=0&h=180", tags:["movies","trailer","film"]},
  {title:"Classic Hollywood Movies", link:"https://www.youtube.com/results?search_query=Classic+Hollywood+Movies", thumbnail:"https://tse1.mm.bing.net/th/id/OIP.3da4oVjLCz75Ri3RHreo2QHaDt?pid=Api&P=0&h=180", tags:["movies","hollywood","film"]},
  
  // Cartoons
  {title:"Telugu Cartoons Collection", link:"https://www.youtube.com/results?search_query=telugu+cartoons", thumbnail:"https://tse3.mm.bing.net/th/id/OIP.iFPefc4SlVMZjrH0DBzxWwHaEK?pid=Api&P=0&h=180", tags:["cartoons","telugu","kids"]},
  {title:"Funny Cartoons Compilation", link:"https://www.youtube.com/results?search_query=Funny+Cartoons+Compilation", thumbnail:"https://tse1.mm.bing.net/th/id/OIP.wUbHwoJmwuCFOvtbJbWWqAHaFj?pid=Api&P=0&h=180", tags:["cartoons","funny","kids"]},
  {title:"Disney Cartoons Collection", link:"https://www.youtube.com/results?search_query=Disney+Cartoons+Collection", thumbnail:"https://tse1.mm.bing.net/th/id/OIP.eWOHzHoPLIFlKdbeW0ME8gHaD2?pid=Api&P=0&h=180", tags:["cartoons","disney","kids"]},
  
  // Cooking
  {title:"Indian food Recipes", link:"https://www.youtube.com/results?search_query=indian+food", thumbnail:"https://tse3.mm.bing.net/th/id/OIP.Ufw0goKNPwhSDqI2YCWTmgHaE8?pid=Api&P=0&h=180", tags:["cooking","indian","food"]},
  {title:"Cooking Pasta Recipe", link:"https://www.youtube.com/results?search_query=Cooking+Pasta+Recipe", thumbnail:"https://tse2.mm.bing.net/th/id/OIP.bcJbNpmeK6NMOhwCat2P8AHaFj?pid=Api&P=0&h=180", tags:["cooking","recipe","food"]},
  {title:"Easy Desserts Recipes", link:"https://www.youtube.com/results?search_query=Easy+Desserts+Recipes", thumbnail:"https://tse3.mm.bing.net/th/id/OIP.johfUgjHa7LRFEIosNV-HwHaLH?pid=Api&P=0&h=180", tags:["cooking","dessert","food"]},

  //Sports
  {title:"Collection of Sports", link:"https://youtube.com/@motive2day-j5n?si=IqsyYfGbL8ggxTEg", thumbnail:"https://tse3.mm.bing.net/th/id/OIP.XwwEnIRycVbZAlKEJgDXsQHaD9?pid=Api&P=0&h=180", tags:["sports","play","people"]},
  {title:"Indoor games", link:"https://www.youtube.com/results?search_query=indoor+games", thumbnail:"https://tse2.mm.bing.net/th/id/OIP.cjlE1AcEVQ3I3WZ8xiXhfAHaE8?pid=Api&P=0&h=180", tags:["sports","indoor_games","kids"]},

  //Reviews
  {title:"Reviews", link:"https://www.youtube.com/results?search_query=reviews", thumbnail:"https://tse1.mm.bing.net/th/id/OIP.g0DgQflQkgG8nF58cAPphQHaEI?pid=Api&P=0&h=180", tags:["reviews","collect","people"]},

  //Gadgets
  {title:"Collection of gadgets", link:"https://www.youtube.com/results?search_query=gadgets", thumbnail:"https://tse4.mm.bing.net/th/id/OIP.tvU1wE_RDp-0n9qN0HKUsAHaEK?pid=Api&P=0&h=180", tags:["gadgets","collect","people"]},
  
  // News
  {title:"Breaking News Live", link:"https://www.youtube.com/results?search_query=Breaking+News+Live", thumbnail:"https://tse3.mm.bing.net/th/id/OIP._QSHHSioI_mFzhFFpol-5gHaEK?pid=Api&P=0&h=180", tags:["news","update","live"]},
  {title:"Global Headlines Today", link:"https://www.youtube.com/results?search_query=Global+Headlines+Today", thumbnail:"https://tse3.mm.bing.net/th/id/OIP.JkxXHZj-7Mn-myDXEMFzxAHaHa?pid=Api&P=0&h=180", tags:["news","global","update"]},
  
  // Motivational
  {title:"Motivational Speech 2025", link:"https://youtube.com/@motive2day-j5n?si=IqsyYfGbL8ggxTEg", thumbnail:"https://tse4.mm.bing.net/th/id/OIP.idiJ-8-ohgyXJHNgsY_FngHaEK?pid=Api&P=0&h=180", tags:["motivational","speech","inspiration"]},
  
  // Science / Education
  {title:"Science Documentary", link:"https://www.youtube.com/results?search_query=Science+Documentary", thumbnail:"https://tse1.mm.bing.net/th/id/OIP.TDoqrhFXaGdde3ys9JhgtAHaFp?pid=Api&P=0&h=180", tags:["science","documentary","education"]}
];
