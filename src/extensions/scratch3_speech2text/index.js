const ArgumentType = require("../../extension-support/argument-type");
const Cast = require("../../util/cast");
const BlockType = require("../../extension-support/block-type");
const formatMessage = require("format-message");

const Speech = require("electron-speech");

class SpeechExtension {
  constructor(runtime) {
    this.runtime = runtime;
    this.recog = Speech({
      lang: "en-US",
      continuous: true,
    });

    this.recog.on("text", (text) => {
      console.log("Recognized:", text);
      this.latestText = text;
    });

    this.latestText = "";
    this.recog.listen();
  }
  get EXTENSION_ID() {
    return "SpeechRecognition";
  }

  getInfo() {
    return [
      {
        id: "speechExtension",
        name: "Speech Recognition",
        blocks: [
          {
            opcode: "getText",

            text: formatMessage({
              id: "speechRecogination.getValue",
              default: "get speech value",
              description: "get speechValue",
            }),
            blockType: BlockType.COMMAND,
          },
        ],
      },
    ];
  }

  getText() {
    console.log(this.latestText);
    return this.latestText || "No speech detected";
  }
}

module.exports = SpeechExtension;
