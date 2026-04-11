const fs = require('fs');

async function gerarImagem(prompt) {
  try {
    const response = await fetch("https://api.nanobanan.as/v1/images/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: prompt })
    });
    const data = await response.json();
    return data.url;
  } catch (err) {
    console.error("Error for prompt:", prompt, err.message);
    return null;
  }
}

async function run() {
  const p1 = "Woman in linen robe with eyes closed, soft morning sunlight filtering through sheer silk curtains, warm golden tones, analog film grain, soft focus, luxury spa sanctuary editorial photography, Vogue aesthetic, serene and timeless";
  const p2 = "Travertine marble spa details, lit candles in soft warm light, rolled Egyptian cotton towels, botanical flowers in water bowl, luxury wellness sanctuary interior, film grain texture, warm beige and earth tones, editorial photography";
  const p3 = "Close-up of hand dropping golden oil drop onto flower petal or glowing skin, macro photography, warm golden light, luxury beauty ritual, soft focus bokeh background, analog film aesthetic, earth tones";
  const p4 = "Fresh green leaves with morning dew drops or smooth river stones, soft natural light, macro texture photography, analog grain, botanical luxury aesthetic, serene and organic, warm natural tones";

  console.log("Fetching images...");
  const u1 = await gerarImagem(p1);
  const u2 = await gerarImagem(p2);
  const u3 = await gerarImagem(p3);
  const u4 = await gerarImagem(p4);

  console.log("URLs:");
  console.log("IMG1:", u1);
  console.log("IMG2:", u2);
  console.log("IMG3:", u3);
  console.log("IMG4:", u4);
}

run();
