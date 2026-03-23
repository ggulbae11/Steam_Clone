import { games } from "../data/games.js"

const params = new URLSearchParams(window.location.search)
const id = params.get("id")

const game = games.find(g => g.id == id)

const img = document.getElementById("game-img")
const title = document.getElementById("game-title")
const price = document.getElementById("game-price")

img.src = game.image
title.innerText = game.title
price.innerText = "$" + game.price