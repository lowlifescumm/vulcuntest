/**
 * Redirects to the dashboard if the user is already logged in.
 */
if (typeof $.cookie('token') === 'undefined'){
    //no cookie
   } else {
    window.location.replace("/dashboard");
   }
   
/**
 * Sets a cookie with the current visit time if one does not already exist.
 */
if (Cookies.get('visitTime') === undefined) {
    var cTime = new Date().getTime();
    Cookies.set('visitTime', cTime, { expires: 1 })
} else {
    
    //86400 24 hrs
}
/**
 * Initializes the countdown timer if the '#count' element exists.
 * @returns {void}
 */
if ($('#count').length){
/**
 * An immediately invoked function expression (IIFE) to encapsulate the countdown logic.
 * @returns {void}
 */
(function () {

    // Define time constants in milliseconds.
    const second = 1000,
        minute = second * 60,
        hour = minute * 60,
        day = hour * 24;

    // Set up an interval to update the countdown every second.
    x = setInterval(function () {
        // Get the current time.
        let now = new Date().getTime(),
            // Calculate the distance between now and the target time.
            distance = parseInt(Cookies.get('visitTime')) + 86400000 - now;
            // Update the countdown elements with the calculated values.
            document.getElementById("hours").innerText = Math.floor((distance % (day)) / (hour)),
            document.getElementById("minutes").innerText = Math.floor((distance % (hour)) / (minute)),
            document.getElementById("seconds").innerText = Math.floor((distance % (minute)) / second);

        //do something later when date is reached

        //seconds
    }, 0)
}())}else{};