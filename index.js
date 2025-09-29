let saleEnDTime = new Date("Oct 5, 2025 23:59:59").getTime();

setInterval(() => {
  let saleStratTime = new Date().getTime();

  let timeAvailable = saleEnDTime - saleStratTime;

  let days = Math.floor(timeAvailable / (1000 * 60 * 60 * 24));
  let hours = Math.floor(
    (timeAvailable % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  let mins = Math.floor((timeAvailable % (1000 * 60 * 60)) / (1000 * 60));
  let sec = Math.floor((timeAvailable % (1000 * 60)) / 1000);

  // console.log(days, "days", hours, "hours", mins, "mins", sec, "sec");

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("mins").innerHTML = mins;
  document.getElementById("sec").innerHTML = sec;

  document.getElementsByClassName("days")[0].innerHTML = " 0 " + days + " days";
  document.getElementsByClassName("hours")[0].innerHTML =
    "  " + hours + " Hour";
  document.getElementsByClassName("mins")[0].innerHTML = "  " + mins + " mins";
  document.getElementsByClassName("sec")[0].innerHTML = "  " + sec + " sec";
  if (timeAvailable < 0) {
    clearInterval();
    document.getElementById("days").innerHTML = "00";
    document.getElementById("hours").innerHTML = "00";
    document.getElementById("mins").innerHTML = "00";
    document.getElementById("sec").innerHTML = "00";

    document.getElementsByClassName("days")[0].innerHTML = " 00";
    document.getElementsByClassName("hours")[0].innerHTML = " 00";
    document.getElementsByClassName("mins")[0].innerHTML = " 00 ";
    document.getElementsByClassName("sec")[0].innerHTML = " 00 ";
  }
}, 1000);
