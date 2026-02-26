const quotes = [
  {
    id: 1,
    text: "В середине трудности лежит возможность",
    author: "Альберт Эйнштейн"
  },
  {
    id: 2,
    text: "Счастье — это когда то, что ты думаешь, говоришь и делаешь, находится в гармонии",
    author: "Махатма Ганди"
  },
  {
    id: 3,
    text: "Самое тёмное время — перед рассветом",
    author: "Томас Фуллер"
  }
]

const count = {}
quotes.forEach(quote => {
  count[quote.id] = 0
})

function getRandomQuote() {

  const availableQuotes = quotes.filter(quote => count[quote.id] < 2);

  if (availableQuotes.length === 0) {

    Object.keys(count).forEach(id => {
      count[id] = 0
    })
    return getRandomQuote(); 
  }

  const random = Math.floor(Math.random() * availableQuotes.length);
  const selectedQuote = availableQuotes[random];


  count[selectedQuote.id]++

  return selectedQuote
}

const btn = document.querySelector(".btn-generate");

btn.addEventListener("click", () => {
  const randomQuote = getRandomQuote()

  const span1 = document.createElement("div")
  span1.textContent = `"${randomQuote.text}" — ${randomQuote.author}`;


  const existingQuote = document.querySelector(".quote")
  if (existingQuote) {
    existingQuote.remove()
  }

  span1.className = "quote"
  document.body.appendChild(span1)
})
