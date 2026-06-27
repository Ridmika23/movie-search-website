let key = "a8a7add0"

function search(){

    //get the typed value of the input field with id "movieInput"
    let movieName = document.getElementById("movieInput").value

    let url = "http://www.omdbapi.com/?t="+movieName+"&apikey="+key


    let httpRequest = new XMLHttpRequest()
    httpRequest.open("Get", url)

    httpRequest.responseType = "json"

    httpRequest.onload = function(){
        console.log(httpRequest.response)
        let movie = httpRequest.response
        
        document.getElementById("title").innerText = movie.Title
        document.getElementById("year").innerText = movie.Year
        document.getElementById("poster").src = movie.Poster
        document.getElementById("plot").innerText = movie.Plot
    }

    httpRequest.send()

}