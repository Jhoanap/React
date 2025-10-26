require('dotenv').config(); //requring it, and adding it
const request = require('request'); //http request created? with request npm module, requiring the module

const similarMoviesURL = (movieTitle, callback) => {
    const apiKey = process.env.TMDB_API_KEY; //tmdb=variable we created that has our APIkey 
    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(movieTitle)}&api_key=${apiKey}`; //storing url with api key, search url with user input
    request({ url: url, json: true }, (error, response) => {// 1st options arguments, 3nd function to run after response(callback,), 2rd request module automatically parses json response
        if (error) {//error handling if unable to connect 
            callback('Unable to connect to Movie service', undefined);
        } else {
            const body = response.body; // storing body from http response in body variable
            if (!body || !body.results || body.results.length === 0) { //checking 3 things: no body returned, result field misisng, api returned no search result 
                callback('Unable to find title', undefined); //eror message to be displayed if one of conditions met
            } else {
                const movies = body.results.slice(0, 8).map(result => ({// extracting portion of array [8results] and creating new array that displays only 3 things
                    Title: result.title,
                    Poster: result.poster_path,
                    Overview: result.overview
                }));
                callback(undefined, movies);  //returns data
            }
        }
    });
};

module.exports = similarMoviesURL; //exporting function
