function showInfo(country) {
  const infoBox = document.getElementById('info-box');
  let message = "";

  switch (country) {
    case 'italy':
      message = "Italy is home to more UNESCO World Heritage Sites than any other country!";
      break;
    case 'japan':
      message = "In Japan, cherry blossom season is a major tourist attraction and cultural celebration.";
      break;
    case 'brazil':
      message = "Brazil is famous for its Carnival festival, one of the largest in the world.";
      break;
    case 'india':
      message = "India is known for its diverse culture, history, and the majestic Taj Mahal.";
      break;
    default:
      message = "Click a country to discover something amazing!";
  }

  infoBox.innerText = message;
}
