const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const formatMessage = require("format-message");
const Cast = require("../../util/cast");
const TargetType = require("../../extension-support/target-type");
const faceapi = require("@vladmandic/face-api");
const predictedAges = [];
const predictedExpressions = [];
const tf = require("@tensorflow/tfjs");

const blockIconURI = 
  "data:image/jpeg;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZCAMAAADzN3VRAAABklBMVEVHcEwvC6BDJKpMBnlMBnk6GaVMBnlMBnlMBnmvt+wA+NlJffPl6Pk1EqI0EaJDJao7//9VPLU8HKdMBnk3FaM1E6MpBJ3j5fhEJ6t3a8ro6/szHqWThNBqU718acY1FqZ8acZnVcBnVsFMBnlMBnkA+Nmutes2FKMA+NlJffOuteuyuu1EJ6sA/9tJffOyuu1cRbk2FKM9OL5KLK1bQ7gkZ7dJgfZLA3h3acivt+yfoOKoq+e/uuaIi9gUtcqk9GwB+tqUkdvX1fPj5vnPzO+lp+aDetGg7WwA9diVk9xlSXWxq9+KhdC7teXJyO8wjMRREXqHqHCRo6mJwHiVkMd6j5ZYdsN5RJsNxMyDsYJ9rXqexpapndGZ0pQZsb0u+LlmLZQ9EZ0yPacpWrVtesxnjM5jVsBICINWKH6WiNI0TppIFn5secu6ve2EhLR3wIV9ecAOw80D69b39PmKyojD0fl7s5Wc4mxFB4E2KKluVnsL1NE42NhaLnfRvN0Nw8w8WqCIyenSudoE6tZkndRMm8wRk9XmAAAAN3RSTlMACsMaLJ02dII0Cgo0BEgSAvK6cjQrAkvXlnRylyv5dejn+XMrUUsqXVJKddY6X3QqNrfYKq86QLH7iQAAAVJJREFUKM+tUtV2wkAU3DYQ3KXU3V0jkJAAwR0KFNe6u3v/uwRogHP6yDze2bkyswB0GrCAB4C+qw49ADwB3GAEQgis8rvr4GsBJNQ0GB4EdOsHPhMLn92gA9AE10/G91qtNp/H5PdjKF/WMkmuslii4VQmFfYaGZX8ryyVKtRpy2nE7LhzmDMVo12tEIlqTE/fwJAlGjGH3C+PydwzYRzrXZ6riwZHbP5tcyiI5F/TWeoHx0c32LJEohxGrZ4dhxtB4lef706SwHb7lWIxmF3aWiNu8NvrfQQJxvPFr6fvj8rm4sxkmwa5L5SaGm5O8gjZKzyQVKA6ZwVwu52cn+Wyh8USSb2Vq7vNT3H32JlYgnJeOqlEjGneU/OAYY4D5AUZKDMtHtR8QzEMJ7wEjrX5xnptQGna5XLRNLowDSBeSz7af/OBNeybRqZsj3G44//mFxk5RpPH7UEmAAAAAElFTkSuQmCC";

class Scratch3API {
  constructor(runtime) {
    this.runtime = runtime;
    this.runtime.emit("EXTENSION_DATA_LOADING", true);
    this.faceApiLoaded = false;
    this.modelsLoaded = false;
    this.canvas = null;
    this.videoEnabled = false;
    this.detectionInterval = null;
  }

  get EXTENSION_ID() {
    return "computer_vision";
  }

  static get DIMENSIONS() {
    return [480, 360];
  }

  static get INTERVAL() {
    return 1000 / 20;
  }

  loadFaceApiScript() {
    if (!this.faceApiLoaded) {
      tf.setBackend("webgl");
      tf.ready();
      const script = document.createElement("script");
      script.src =
        "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/dist/face-api.js";
      script.onload = () => {
        console.log("face-api.js loaded successfully");
        this.faceApiLoaded = true;
      };
      document.head.appendChild(script);
    }
  }

  unloadFaceApiScript() {
    if (this.faceApiLoaded) {
      const faceApiScript = document.querySelector(
        'script[src="https://cdn.jsdelivr.net/npm/@vladmandic/face-api/dist/face-api.js"]'
      );
      const canvas = this.canvas;

      if (faceApiScript) {
        faceApiScript.remove();
        this.faceApiLoaded = false;
        console.log("face-api.js script unloaded.");
        setTimeout(() => {
          this.clearCanvas(canvas);
          console.log("Canvas cleared after script unload.");
        }, 1000);
      }
      this.modelsLoaded = false;
    }
  }

  getInfo() {
    return [
      {
        id: "facedetection",
        blockIconURI: blockIconURI,
        name: formatMessage({
          id: "faceSensing.categoryName",
          default: "Computer Vision",
          description: "Name of the face detection extension",
        }),
        color1: "#4CB0C7",
        color2: "#7E792D",
        blocks: [
          {
            opcode: "openCamera",
            text: formatMessage({
              id: "faceSensing.openCamera",
              default: "open camera [STATE]",
              description:
                "Block to start or stop the webcam for face detection",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "onOffMenu",
                defaultValue: "on",
              },
            },
            filter: [TargetType.SPRITE],
          },
          {
            opcode: "startFaceDetection",
            text: formatMessage({
              id: "faceSensing.startFaceDetection",
              default: "Start Face Detection [STATE]",
              description: "Block to start face detection",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "onOffMenu",
                defaultValue: "on",
              },
            },
            filter: [TargetType.SPRITE],
          },
          {
            opcode: "showDetectedAge",
            text: formatMessage({
              id: "faceSensing.showDetectedAge",
              default: "show detected age",
              description: "Block to display the detected age",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
            filter: [TargetType.SPRITE],
          },
          {
            opcode: "showDetectedExpression",
            text: formatMessage({
              id: "faceSensing.showDetectedExpression",
              default: "show detected expression",
              description: "Block to display the detected face expression",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
            filter: [TargetType.SPRITE],
          },
          {
            opcode: "getNosePosition",
            text: formatMessage({
              id: "faceSensing.getNosePosition",
              default: "get nose position",
              description: "Block to get the X and Y positions of the nose",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
            filter: [TargetType.SPRITE],
          },
          // {
          //   opcode: "getXPositionOfLandmark",
          //   text: formatMessage({
          //     id: "faceSensing.getXPositionOfLandmark",
          //     default: "get X position of [LANDMARK]",
          //     description:
          //       "Block to get the X  positions of given landmarks points",
          //   }),
          //   blockType: BlockType.REPORTER,
          //   arguments: {
          //     LANDMARK: {
          //       type: ArgumentType.STRING,
          //       menu: "landmarkMenu",
          //       defaultValue: "nose",
          //     },
          //   },
          //   filter: [TargetType.SPRITE],
          // },
          // {
          //   opcode: "getYPositionOfLandmark",
          //   text: formatMessage({
          //     id: "faceSensing.getYPositionOfLandmark",
          //     default: "get Y position of [LANDMARK]",
          //     description:
          //       "Block to get the Y positions of given landmarks points",
          //   }),
          //   blockType: BlockType.REPORTER,
          //   arguments: {
          //     LANDMARK: {
          //       type: ArgumentType.STRING,
          //       menu: "landmarkMenu",
          //       defaultValue: "nose",
          //     },
          //   },
          //   filter: [TargetType.SPRITE],
          // },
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
          landmarkMenu: {
            acceptReporters: true,
            items: [
              {
                text: formatMessage({ id: "leftEye", default: "leftEye" }),
                value: "leftEye",
              },
              {
                text: formatMessage({ id: "rightEye", default: "rightEye" }),
                value: "rightEye",
              },
              {
                text: formatMessage({ id: "leftEar", default: "leftEar" }),
                value: "leftEar",
              },
              {
                text: formatMessage({ id: "rightEar", default: "rightEar" }),
                value: "rightEar",
              },
              {
                text: formatMessage({ id: "nose", default: "nose" }),
                value: "nose",
              },
            ],
          },
        },
      },
    ];
  }
  openCamera(args) {
    const state = Cast.toString(args.STATE);
    const delay = 500;

    if (state === "on") {
      setTimeout(() => {
        this.startVideo(); // Start the video feed
      }, delay);
    } else if (state === "off") {
      setTimeout(() => {
        this.stopVideo(); // Stop the video feed
      }, delay);
    }
  }
  async startFaceDetection(args) {
    const state = Cast.toString(args.STATE);
    this.showAlert("Loading Computer Vision Model. Please wait...");
    if (state === "on") {
      if (!this.faceApiLoaded) {
        this.loadFaceApiScript(); // Load face-api.js script if not loaded
      }

      if (!this.modelsLoaded) {
        await this.loadFaceDetectionModels(); // Load the models
        this.modelsLoaded = true;
      }
      this.closeAlert();

      const video = (this.runtime.ioDevices.video && this.runtime.ioDevices.video.provider && this.runtime.ioDevices.video.provider.video) || null;
      if (!this.videoEnabled) {
        console.error("Camera is not open. Face detection cannot start.");
        return; // Exit if camera isn't open
      } else {
        this.handleVideoPlay(video); // Start video playback for detection
      }
    } else if (state === "off") {
      // Clear the detection interval if it's running
      if (this.detectionInterval) {
        clearInterval(this.detectionInterval);
        this.detectionInterval = null; // Reset the interval variable
      }

      this.unloadFaceApiScript();
      this.stopVideo();

      console.log("Face detection stopped.");
    }
  }

  async loadFaceDetectionModels() {
    const modelPath =
      "https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.14/model/";
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri(modelPath);
      await faceapi.nets.ageGenderNet.loadFromUri(modelPath);
      await faceapi.nets.faceLandmark68Net.loadFromUri(modelPath);
      await faceapi.nets.faceExpressionNet.loadFromUri(modelPath);
      console.log("Face detection models loaded successfully.");
    } catch (error) {
      console.error("Error loading face detection models:", error);
    }
  }

  handleVideoPlay() {
    const video = this.runtime.ioDevices.video.provider.video;
    console.log("video element", video);

    if (video.play()) {
      console.log("video is playing");
      this.startFaceDetectionPolling(video);
    }
  }
  async startFaceDetectionPolling(video) {
    const displaySize = {
      width: Scratch3API.DIMENSIONS[0],
      height: Scratch3API.DIMENSIONS[1],
    };
    const canvas = this.createCanvas();
    const resizeCanvas = faceapi.matchDimensions(canvas, displaySize);

    this.detectionInterval = setInterval(async () => {
      if (video.paused || video.ended) {
        clearInterval(this.detectionInterval);
        this.detectionInterval = null;
        return;
      }

      try {
        const detections = await faceapi
          .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
          .withFaceLandmarks()
          .withAgeAndGender()
          .withFaceExpressions();

        if (detections.length > 0) {
          const resizedDetections = faceapi.resizeResults(
            detections,
            resizeCanvas
          );
          canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
          this.drawFlippedFaceDetails(canvas, resizedDetections);

          predictedAges.length = 0;
          predictedExpressions.length = 0;

          detections.forEach((detection) => {
            const age = detection.age;
            const dominantExpression = this.getDominantExpression(
              detection.expressions
            );

            predictedAges.push(age);
            predictedExpressions.push({
              expression: dominantExpression,
              landmarks: detection.landmarks, // Store landmarks along with expression
            });

            console.log("Detected expression:", dominantExpression);
          });
        } else {
          this.clearCanvas(canvas);
        }
      } catch (error) {
        console.error("Error detecting faces:", error);
      }
    }, 100);
  }
  drawFlippedFaceDetails(canvas, resizedDetections) {
    const ctx = canvas.getContext("2d");
    const canvasWidth = canvas.width;

    resizedDetections.forEach((detection) => {
      // Flip the bounding box
      const box = detection.detection.box;
      const flippedBox = {
        x: canvasWidth - (box.x + box.width),
        y: box.y,
        width: box.width,
        height: box.height,
      };

      // Draw the flipped detection box
      ctx.strokeStyle = "blue"; // Color for detection box
      ctx.lineWidth = 2;
      ctx.strokeRect(
        flippedBox.x,
        flippedBox.y,
        flippedBox.width,
        flippedBox.height
      );

      // Draw age and gender
      const age = Math.round(detection.age);
      const gender = detection.gender;
      ctx.fillStyle = "blue";
      ctx.fillText(
        `${gender} (${age} years)`,
        flippedBox.x,
        flippedBox.y > 10 ? flippedBox.y - 5 : 10
      );

      // Get the nose position and flip it
      const nosePosition = detection.landmarks.getNose()[6]; // Get the nose tip
      const flippedNosePosition = {
        x: canvasWidth - nosePosition.x, // Flip x-coordinate
        y: nosePosition.y, // Keep y-coordinate the same
      };

      // Draw the flipped nose position
      ctx.fillStyle = "red"; // Color for the nose landmark
      ctx.beginPath();
      ctx.arc(
        flippedNosePosition.x,
        flippedNosePosition.y,
        3 /* radius */,
        0,
        2 * Math.PI
      ); // Draw circle at nose position
      ctx.fill();

      // Draw expressions
      const expressions = detection.expressions;
      const dominantExpression = this.getDominantExpression(expressions);
      ctx.fillStyle = "white";
      ctx.fillText(
        `Expression: ${dominantExpression.expression}`,
        flippedBox.x,
        flippedBox.y + flippedBox.height + 15
      );
    });
  }

  // Utility function to get the dominant expression
  getDominantExpression(expressions) {
    const expressionEntries = Object.entries(expressions);
    const maxEntry = expressionEntries.reduce((prev, current) =>
      prev[1] > current[1] ? prev : current
    );
    return { expression: maxEntry[0], confidence: maxEntry[1] };
  }
  getNosePosition() {
    // Check if any faces were detected
    if (predictedExpressions.length > 0) {
      // Get the last detected face's landmarks
      const lastDetection =
        predictedExpressions[predictedExpressions.length - 1];

      // Ensure landmarks are available
      if (lastDetection.landmarks) {
        // Get the nose position landmarks
        const nosePositions = lastDetection.landmarks.getNose();

        // If the nose landmarks exist, return the coordinates of the nose tip
        if (nosePositions && nosePositions.length > 0) {
          const noseTip = nosePositions[3]; // Nose tip is usually at index 3
          return `${Math.round(noseTip.x)},${Math.round(noseTip.y)}`;
        }
      }
    }
    // If no nose is detected, return a default message
    return "No Nose Detected";
  }
  createCanvas() {
    if (!this.canvas) {
      this.canvas = document.createElement("canvas");
      this.canvas.width = Scratch3API.DIMENSIONS[0];
      this.canvas.height = Scratch3API.DIMENSIONS[1];
      this.canvas.style.position = "absolute";
      this.canvas.style.top = "100px";
      this.canvas.style.right = "10px";
      this.canvas.style.zIndex = "2"; // Ensure it's above the video

      document.body.appendChild(this.canvas);
      console.log("Canvas created and added to DOM.");
    }
    return this.canvas;
  }
  getXPositionOfLandmark(args) {
    const landmark = Cast.toString(args.LANDMARK);
    if (predictedExpressions.length === 0) return "N/A";
    const landmarks = predictedExpressions[0].landmarks;

    switch (landmark) {
      case "nose":
        return 240 - landmarks.getNose()[6].x;
      case "leftEye":
        return 240 - landmarks.getLeftEye()[0].x;
      case "rightEye":
        return 240 - landmarks.getRightEye()[0].x;
      case "leftEar":
        return 240 - landmarks.getLeftEye()[0].x; // Using eye as a proxy for ear
      case "rightEar":
        return 240 - landmarks.getRightEye()[0].x; // Using eye as a proxy for ear
      default:
        return "N/A";
    }
  }
  getYPositionOfLandmark(args) {
    const landmark = Cast.toString(args.LANDMARK);
    if (predictedExpressions.length === 0) return "N/A";
    const landmarks = predictedExpressions[0].landmarks;

    switch (landmark) {
      case "nose":
        return 180 - landmarks.getNose()[6].y;
      case "leftEye":
        return 180 - landmarks.getLeftEye()[0].y;
      case "rightEye":
        return 180 - landmarks.getRightEye()[0].y;
      case "leftEar":
        return 180 - landmarks.getLeftEye()[0].y; // Using eye as a proyy for ear
      case "rightEar":
        return 180 - landmarks.getRightEye()[0].x; // Using eye as a proxy for ear
      default:
        return "N/A";
    }
  }
  clearCanvas(canvas) {
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      console.log("Canvas cleared.");
    }
  }
  drawDetectionBoxes(canvas, resizedDetections) {
    faceapi.draw.drawDetections(canvas, resizedDetections);
  }

  // drawFaceLandmarks(canvas, resizedDetections) {
  //     faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
  // }

  showDetectedAge() {
    const averageAge = predictedAges.length
      ? predictedAges.reduce((total, a) => total + a, 0) / predictedAges.length
      : 0;
    return averageAge.toFixed(0);
  }

  showDetectedExpression() {
    if (predictedExpressions.length > 0) {
      const { expression, confidence } = predictedExpressions[0]; // Extract expression and confidence
      return `${expression.expression}`; // Return expression with confidence
    } else {
      return "No Expression Detected";
    }
  }
  startVideo() {
    if (!this.videoEnabled) {
      this.runtime.ioDevices.video.enableVideo();
      this.videoEnabled = true;
      console.log("Video feed enabled.");
    }
  }

  stopVideo() {
    if (this.videoEnabled) {
      this.runtime.ioDevices.video.disableVideo();
      this.clearCanvas(this.canvas);
      this.videoEnabled = false;
      console.log("Video feed disabled.");
    }
  }

  showAlert(message) {
    if (this.popupElement) this.closeAlert(); // Prevent duplicate alerts

    const popup = document.createElement("div");
    popup.className = "popup";
    popup.textContent = message;
    popup.style.cssText = `
    position: fixed;
    top: 100px; /* Position from the top */
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.8); /* Semi-transparent black background */
    color: white; /* Text color */
    padding: 20px; /* Internal padding for spacing */
    height: 200px; /* Fixed height */
    width: 300px; /* Fixed width */
    border-radius: 10px; /* Rounded corners */
    z-index: 10000; /* Ensures it appears above other elements */
    font-size: 16px; /* Slightly larger text */
    text-align: center; /* Centered text */
    display: flex; /* Flexbox for centering content */
    align-items: center; /* Vertically centered content */
    justify-content: center; /* Horizontally centered content */
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.5); /* Subtle shadow for depth */
  `;
    document.body.appendChild(popup);
    this.popupElement = popup;
  }

  closeAlert() {
    if (this.popupElement) {
      this.popupElement.remove();
      this.popupElement = null;
    }
  }
}
module.exports = Scratch3API;
