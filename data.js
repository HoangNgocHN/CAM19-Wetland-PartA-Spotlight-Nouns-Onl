/**
 * DATA.JS - Sentence Spotlight Game
 * ===================================
 * Nội dung nguyên văn từ slide Sentence Selection.
 * CAM 19 - The global importance of wetlands, Paragraph 1 (Concept Nouns).
 *
 * Mỗi object trong QUESTIONS gồm:
 *   - word:    từ vựng cần học
 *   - def:     định nghĩa tiếng Anh (hiện trong feedback để củng cố nghĩa)
 *   - correct: câu thể hiện ĐÚNG nghĩa từ (đáp án)
 *   - wrongs:  3 câu KHÔNG thể hiện nghĩa từ (đáp án nhiễu)
 */

const QUESTIONS = [
  {
    word: "wetland",
    def: "land with a lot of water",
    correct: "This wetland has many birds.",
    wrongs: [
      "This desert is very dry.",
      "This mountain is very tall.",
      "This book is very thick."
    ]
  },
  {
    word: "areas",
    def: "places or parts of a place",
    correct: "These areas are very busy.",
    wrongs: [
      "This apple is very sweet.",
      "These songs are very loud.",
      "These shoes are very new."
    ]
  },
  {
    word: "soil",
    def: "the top part of the ground where plants grow",
    correct: "The soil is good for plants.",
    wrongs: [
      "The sky is good for birds.",
      "The water is good for fish.",
      "The shop is good for toys."
    ]
  },
  {
    word: "surface",
    def: "the top layer of something",
    correct: "The surface of the water is calm.",
    wrongs: [
      "The sound of the car is loud.",
      "The taste of the soup is sweet.",
      "The smell of the flower is nice."
    ]
  },
  {
    word: "ecosystems",
    def: "systems where plants and animals live together",
    correct: "Forest ecosystems are rich.",
    wrongs: [
      "Forest trees are tall.",
      "Forest roads are narrow.",
      "Forest houses are old."
    ]
  },
  {
    word: "development",
    def: "when something grows or becomes better",
    correct: "City development is very fast.",
    wrongs: [
      "City traffic is very slow.",
      "City food is very cheap.",
      "City people are very kind."
    ]
  },
  {
    word: "drainage schemes",
    def: "plans to remove water from land",
    correct: "These drainage schemes help farms.",
    wrongs: [
      "These old books help students.",
      "These warm clothes help kids.",
      "These big trees help birds."
    ]
  },
  {
    word: "extraction",
    def: "taking something out from the ground",
    correct: "Oil extraction is common here.",
    wrongs: [
      "Oil cooking is common here.",
      "Oil prices are very high.",
      "Oil companies are very big."
    ]
  },
  {
    word: "minerals",
    def: "natural things in the ground like gold or salt",
    correct: "These minerals are valuable.",
    wrongs: [
      "These cookies are delicious.",
      "These toys are colorful.",
      "These clothes are clean."
    ]
  },
  {
    word: "pesticides",
    def: "chemicals used to kill insects on plants",
    correct: "Farmers use pesticides on crops.",
    wrongs: [
      "Farmers wear hats in the sun.",
      "Farmers sell vegetables at markets.",
      "Farmers wake up very early."
    ]
  },
  {
    word: "fertilizers",
    def: "substances added to soil to help plants grow",
    correct: "Fertilizers help plants grow.",
    wrongs: [
      "Books help students learn.",
      "Friends help me with homework.",
      "Maps help travelers find places."
    ]
  },
  {
    word: "pollutants",
    def: "harmful things that make air, water, or land dirty",
    correct: "These pollutants are dangerous.",
    wrongs: [
      "These flowers are beautiful.",
      "These cookies are sweet.",
      "These songs are relaxing."
    ]
  },
  {
    word: "construction works",
    def: "building things like houses or roads",
    correct: "Construction works start today.",
    wrongs: [
      "Piano lessons start today.",
      "English classes start today.",
      "Football matches start today."
    ]
  },
  {
    word: "plant",
    def: "a living thing that grows in soil",
    correct: "This plant is very small.",
    wrongs: [
      "This book is very thick.",
      "This song is very loud.",
      "This pen is very long."
    ]
  }
];
