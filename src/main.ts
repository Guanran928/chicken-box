const audioCache: Record<string, AudioBuffer> = {};

const audioPlay = async (url: string) => {
  if (!audioCache[url]) {
    const context = new AudioContext();
    const audioBuffer = await fetch(url)
      .then((res) => res.arrayBuffer())
      .then((arrayBuffer) => context.decodeAudioData(arrayBuffer));

    audioCache[url] = audioBuffer;
  }

  const context = new AudioContext();
  const source = context.createBufferSource();
  source.buffer = audioCache[url];
  source.connect(context.destination);
  source.start();
};

const chicken = document.querySelector("#chicken")! as HTMLButtonElement;
const you = document.querySelector("#you")! as HTMLButtonElement;
const so = document.querySelector("#so")! as HTMLButtonElement;
const beautiful = document.querySelector("#beautiful")! as HTMLButtonElement;

chicken.onclick = () => audioPlay("/chicken.opus");
you.onclick = () => audioPlay("/you.opus");
so.onclick = () => audioPlay("/so.opus");
beautiful.onclick = () => audioPlay("/beautiful.opus");

document.onkeydown = function (e) {
  switch (e.key) {
    case "1":
      audioPlay("/chicken.opus");
      break;
    case "2":
      audioPlay("/you.opus");
      break;
    case "3":
      audioPlay("/so.opus");
      break;
    case "4":
      audioPlay("/beautiful.opus");
      break;
  }
};
