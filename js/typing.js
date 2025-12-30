const text = `
Happy New Year, my pyaara bachhaa. As this year closes, all I can feel is gratitude that I get to step into the next one with you. You are the most beautiful surprise this year gave me. Something I never expected, but now can’t imagine my life without. Since we met online on 6th October, everything shifted so quietly yet so deeply. My days feel softer, my heart feels calmer, and somehow, without even trying, you brought my heart the peace it had been craving.

I love how we already fantasize about the future like it’s ours to build, brick by brick, dream by dream. I can’t wait to finally be together, to turn all these words, calls, and late-night talks into real moments. If the next eight years feel even half as warm as these past three months, I know life will be magical. You’re something I never want to lose. You're my constant, my comfort, my home.

Thank you for loving me, for choosing me, for being you. Truly… thank you for existing. You feel like home in a way I didn’t know was possible. Also, you are officially the best chef in the world—I’m already dreaming about having rajma with you again. And yes, you are the sexiest, hottest human alive; my eyes don’t even recognize anyone else anymore. My heart found its place in you, and I can’t wait to keep walking forward, hand in hand, into this new year and all the ones after. 💫❤️

Happy New Year babyyy jiii (lotsss of kisses)❤️
`;

let index = 0;
const speed = 8;
const target = document.getElementById("typing");

function typeEffect() {
  if (index < text.length) {
    const char = text.charAt(index);
    if (char === "\n") {
      target.innerHTML += "<br><br>";
    } else {
      target.innerHTML += char;
    }
    index++;
    setTimeout(typeEffect, speed);
  }
}

typeEffect();
