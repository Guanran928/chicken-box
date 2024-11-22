type Button = {
  id: string;
  text: string;
  key: string;
  code: string;
  file: string;
};

const audioCache: Record<string, AudioBuffer> = {};
const audioContext = new AudioContext();

const audioPlay = async (url: string) => {
  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }

  if (!audioCache[url]) {
    const audioBuffer = await fetch(url)
      .then((res) => res.arrayBuffer())
      .then((arrayBuffer) => audioContext.decodeAudioData(arrayBuffer));

    audioCache[url] = audioBuffer;
  }

  const source = audioContext.createBufferSource();
  source.buffer = audioCache[url];
  source.connect(audioContext.destination);
  source.start();
};

const buttons: Button[][] = [
  [
    {
      id: "chicken",
      text: "鸡",
      key: "1",
      code: "Digit1",
      file: "/one/chicken.opus",
    },
    {
      id: "you",
      text: "你",
      key: "2",
      code: "Digit2",
      file: "/one/you.opus",
    },
    {
      id: "so",
      text: "太",
      key: "3",
      code: "Digit3",
      file: "/one/so.opus",
    },
    {
      id: "beautiful",
      text: "美",
      key: "4",
      code: "Digit4",
      file: "/one/beautiful.opus",
    },
  ],
  [
    {
      id: "sing",
      text: "唱",
      key: "Q",
      code: "KeyQ",
      file: "/two/sing.opus",
    },
    {
      id: "jump",
      text: "跳",
      key: "W",
      code: "KeyW",
      file: "/two/jump.opus",
    },
    {
      id: "rap",
      text: "rap",
      key: "E",
      code: "KeyE",
      file: "/two/rap.opus",
    },
    {
      id: "basketball",
      text: "篮球",
      key: "R",
      code: "KeyR",
      file: "/two/basketball.opus",
    },
  ],
];

buttons.forEach((row) => {
  const container = document.querySelector(`#cxk-container`) as HTMLDivElement;
  const buttonGroup = document.createElement("div");

  container.appendChild(buttonGroup);

  row.forEach(({ id, text, key, file }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = id;
    button.textContent = text;
    button.onclick = () => audioPlay(file);

    const buttonKey = document.createElement("p");
    buttonKey.textContent = key;

    buttonGroup.appendChild(button);
    button.appendChild(buttonKey);
  });
});

document.onkeydown = (e) => {
  const button = buttons.flat().find((b) => b.code === e.code);
  if (button) {
    audioPlay(button.file);
  }
};
