const ArgumentType = require("openblock-vm/src/extension-support/argument-type");
const BlockType = require("openblock-vm/src/extension-support/block-type");
const Cast = require("openblock-vm/src/util/cast");
const TargetType = require("openblock-vm/src/extension-support/target-type");
const formatMessage = require("format-message");

const blockIconURI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAgVBMVEVHcEwwMmMwM2YwMmIwMmMwMmMxNm8wMmMyOno/Ze0wMmNAZu8wMmNAZu8wMmMwMmNAZu9AZu9AZu9AZu86U7tAZu8wMmMwMmNAZu9AZu9AZu9AZvBAZu8/ZewwMWIwMmNAZu8wMmNAZu8wMmNAZu8wMWEwMmMwMmMwMmNAZu8wMmP8Ue8lAAAAKXRSTlMAugcSHeML1gSZyvn2Sd9y8rfFQOpiw0PTc+vhizYZrBaXI16pGiWH6cCzHk8AAAHUSURBVEjHtZZte4IgFIbJysGQRMipqMuVbqP//wOnrJIX2fC6tudDfYj76rxwHg4AhrqKUUnL5gxCxRmWSmUeSJBa3kWrIOJcylmChCCN1JXFzgH4XuzMP6kNhHKbiD/2ySGN9EywgcgKRoZgeh2VXDQkfxzGGR0/jxtLnxNy3SwigrMJ2VtKFPKyHFiVC8zaYWfqTSGp3vgZETknnMea4Hhid0quydtWa7yeOmZZfXzWdJpObou0mEvfmhWedHzSpBAA9ZJnDiHRVpPb15auRnKXWArsV+SH9CGvWrYQmF3k4VHkDlGJWiSwjex8rexUsTLC89IKzHdhILo1r8yEhfiuJVHlFZnbShR5Ln8//coIcXuJfCNWqzlHWP6O3AcZq9wXiAXkpm+ErkFugdHAwN7Hr1Xpfyb7MX2iuiHYiiLDRnrkd5iu9yEHS7PDdA1dRNCrpmEYXj9mh4G8KeWqyz+pChqxuLgUD0uu/maQUazZReQ6zG1WMA52mPugNX1wYOCs/CJrtdIdXzSpQm0vusGCcy/Kpu19F0bZ+OZq2DiIWp6zMId5pEPqQIfxFzrg4XOeVwBNuc9rwCN+SJ5SuGpVAPaqYC0kfPXak//bchW2wn0BXKyu2pR4fFQAAAAASUVORK5CYII=";

class Scratch3TeachableMachineTest {
  constructor(runtime) {
    this.runtime = runtime;
    this.model = null;
    this.predictions = [];
    this.isModelLoaded = false;
    this.detectionActive = false;
    this.maxPredictions = 0;
    this.videoEnabled = false;
    this.canvas = null;
    this.detectionInterval = null;
    
    // Load required scripts dynamically
    this.loadRequiredScripts();
    console.log("Extension initialized");
  }

  async loadRequiredScripts() {
    return new Promise((resolve) => {
      if (window.tmImage && window.tf) {
        console.log("Scripts already loaded");
        resolve();
        return;
      }

      console.log("Loading TensorFlow.js...");
      const tfScript = document.createElement('script');
      tfScript.src = 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest/dist/tf.min.js';
      tfScript.onload = () => {
        console.log("TensorFlow.js loaded, loading Teachable Machine...");
        const tmScript = document.createElement('script');
        tmScript.src = 'https://cdn.jsdelivr.net/npm/@teachablemachine/image@latest/dist/teachablemachine-image.min.js';
        tmScript.onload = () => {
          console.log("Teachable Machine loaded");
          resolve();
        };
        document.head.appendChild(tmScript);
      };
      document.head.appendChild(tfScript);
    });
  }
  openCamera(args) {
    const state = Cast.toString(args.STATE);
    if (state === "on") {
      this.startVideo();
    } else {
      this.stopVideo();
    }
  }

  startVideo() {
    if (!this.videoEnabled) {
      this.runtime.ioDevices.video.enableVideo();
      this.videoEnabled = true;
      console.log("Camera enabled");
    }
  }

  stopVideo() {
    if (this.videoEnabled) {
      this.runtime.ioDevices.video.disableVideo();
      this.clearCanvas();
      this.videoEnabled = false;
      console.log("Camera disabled");
    }
  }

  async loadModel(args) {
    try {
      const modelURL = Cast.toString(args.URL);
      console.log("Loading model from:", modelURL);

      await this.loadRequiredScripts();
      
      this.model = await window.tmImage.load(
        `${modelURL}model.json`,
        `${modelURL}metadata.json`
      );
      
      this.maxPredictions = this.model.getTotalClasses();
      this.isModelLoaded = true;
      console.log("Model loaded with", this.maxPredictions, "classes");
    } catch (error) {
      console.error("Model loading failed:", error);
      this.showAlert("Failed to load model!");
    }
  }


  async startDetection(args) {
    const state = Cast.toString(args.STATE);
    
    if (state === "on") {
      if (!this.isModelLoaded) {
        this.showAlert("Load model first!");
        return;
      }

      if (!this.videoEnabled) {
        this.showAlert("Enable camera first!");
        return;
      }

      this.detectionActive = true;
      this.createCanvas();
      this.predictionLoop();
    } else {
      this.detectionActive = false;
      if (this.detectionInterval) {
        clearInterval(this.detectionInterval);
        this.detectionInterval = null;
      }
      this.clearCanvas();
    }
  }
  createCanvas() {
    if (!this.canvas) {
      this.canvas = document.createElement("canvas");
      this.canvas.style.position = "absolute";
      this.canvas.style.top = "20px";
      this.canvas.style.right = "20px";
      this.canvas.style.zIndex = "1000";
      document.body.appendChild(this.canvas);
    }
    return this.canvas;
  }

  clearCanvas() {
    if (this.canvas) {
      const ctx = this.canvas.getContext("2d");
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  async predictionLoop() {
    const video = this.runtime.ioDevices.video.provider.video;
    this.canvas.width = video.videoWidth;
    this.canvas.height = video.videoHeight;

    while (this.detectionActive) {
      try {
        this.predictions = await this.model.predict(video);
        this.drawPredictions();
        await new Promise(resolve => requestAnimationFrame(resolve));
      } catch (error) {
        console.error("Prediction error:", error);
        this.detectionActive = false;
      }
    }
  }

  drawPredictions() {
    const ctx = this.canvas.getContext("2d");
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    if (this.predictions.length > 0) {
      const topPrediction = this.predictions.reduce((prev, current) => 
        (prev.probability > current.probability) ? prev : current
      );
      
      ctx.fillStyle = "#4CB0C7";
      ctx.font = "16px Arial";
      ctx.fillText(
        `${topPrediction.className}: ${Math.round(topPrediction.probability * 100)}%`,
        10, 30
      );
    }
  }

  getTopPrediction() {
    if (!this.predictions.length) return "";
    return this.predictions.reduce((a, b) => 
      a.probability > b.probability ? a : b
    ).className;
  }

  showAlert(message) {
    console.log("Alert:", message);
  }

  get EXTENSION_ID() {
    return "teachableMachineTest";
  } 
  getInfo() {
    return [
      {
        id: "teachableMachine",
        name: formatMessage({
          id: "teachableMachine.categoryName",
          default: "Machine Learning Model",
          description: "Machine Learning Model",
        }),
        // extensions: ['colours_machine'],
        blockIconURI: blockIconURI,
        color1: "#7BB32D",
        blocks: [
          {
            opcode: "openCamera",
            text: formatMessage({
              id: "teachableMachine.openCamera",
              default: "open camera [STATE]",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "stateMenu",
                defaultValue: "on"
              }
            }
          },
          {
            opcode: "loadModel",
            text: formatMessage({
              id: "teachableTest.loadModel",
              default: "load Model [URL]",
              description: "Block to start face detection",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              URL:{
                type: ArgumentType.STRING,
                defaultValue: "https://teachablemachine.withgoogle.com/models/YOUR_MODEL_ID/"
              }
              }
          },
          {
            opcode: "startDetection",
            text: formatMessage({
              id: "teachableTest.startDetection",
              default: "start detection [STATE]",
              description: "Block to start face detection",
            }),
            blockType: BlockType.COMMAND,
            arguments:{
              STATE:{
                type: ArgumentType.STRING,
                menu: "onOffMenu",
                defaultValue: "on"
              }
            }
          },
          {
            opcode: "getTopPrediction",
            text: formatMessage({
              id: "teachableMachine.getTopPrediction",
              default: "top prediction",
            }),
            blockType: BlockType.REPORTER,
          }
        ],
        menus: {
          onOffMenu: {
            acceptReporters: true,
            items: [
              { text: formatMessage({ id: "on", default: "on" }), value: "on" },
              {
                text: formatMessage({ id: "off", default: "off" }),
                value: "off",
              },
            ],
          },
          stateMenu: {
            acceptReporters: true,
            items: [
              { text: "on", value: "on" },
              { text: "off", value: "off" }
            ]
          }
        },
      },
    ];
  }
}
module.exports = Scratch3TeachableMachineTest;