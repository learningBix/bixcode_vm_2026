const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const formatMessage = require("format-message");
const Video = require("../../io/video");
const StageLayering = require("../../engine/stage-layering");
const Cast = require("../../util/cast.js");
const cocoSsd = require("@tensorflow-models/coco-ssd");

const DefaultStageWidth = 480;
const DefaultStageHeight = 360;

const MakerAttributes = {
  color4f: [0.0, 0.0, 1.0, 1.0],
  diameter: 3,
};

const blockIconURI =
  "data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgNTEyIDUxMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayI+PGxpbmVhckdyYWRpZW50IGlkPSJsaW5lYXItZ3JhZGllbnQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4MT0iMTEyLjAxIiB4Mj0iNDM2LjcxIiB5MT0iMTEyLjYxIiB5Mj0iNDM3LjMyIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMwMDU2NzAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwMDU2NzAiIHN0b3Atb3BhY2l0eT0iMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJsaW5lYXItZ3JhZGllbnQtMiIgeDE9IjMxNC4yMSIgeDI9IjUzMC40MiIgeGxpbms6aHJlZj0iI2xpbmVhci1ncmFkaWVudCIgeTE9Ijg3LjYiIHkyPSIzMDMuODEiLz48bGluZWFyR3JhZGllbnQgaWQ9ImxpbmVhci1ncmFkaWVudC0zIiB4MT0iODYuNzEiIHgyPSIzMDEuOTUiIHhsaW5rOmhyZWY9IiNsaW5lYXItZ3JhZGllbnQiIHkxPSIzMTUuMTEiIHkyPSI1MzAuMzUiLz48ZyBpZD0iTGF5ZXJfMiIgZGF0YS1uYW1lPSJMYXllciAyIj48ZyBpZD0iTGF5ZXJfMl9jb3B5XzUiIGRhdGEtbmFtZT0iTGF5ZXIgMiBjb3B5IDUiPjxnIGlkPSJfMTE3IiBkYXRhLW5hbWU9IjExNyI+PGcgZmlsbD0iIzAwNTY3MCI+PHBhdGggZD0ibTEzMS44OCAyMTEuMTh2LTczYTYuMzIgNi4zMiAwIDAgMSA2LjMyLTYuMzJoNzNhOSA5IDAgMCAwIDktOXYtMTIuODZhOSA5IDAgMCAwIC05LTloLTczYTM3LjIxIDM3LjIxIDAgMCAwIC0zNy4yIDM3LjJ2NzNhOSA5IDAgMCAwIDkgOWgxM2E5IDkgMCAwIDAgOC44OC05LjAyeiIvPjxwYXRoIGQ9Im0zMDAuODIgMTMxLjg4aDczYTYuMzIgNi4zMiAwIDAgMSA2LjMyIDYuMzJ2NzNhOSA5IDAgMCAwIDkgOWgxM2E5IDkgMCAwIDAgOS05di03M2EzNy4yMSAzNy4yMSAwIDAgMCAtMzcuMzQtMzcuMmgtNzNhOSA5IDAgMCAwIC05IDl2MTNhOSA5IDAgMCAwIDkuMDIgOC44OHoiLz48cGF0aCBkPSJtMzgwLjEyIDMwMC44MnY3M2E2LjMyIDYuMzIgMCAwIDEgLTYuMzIgNi4zMmgtNzNhOSA5IDAgMCAwIC05IDl2MTNhOSA5IDAgMCAwIDkgOWg3M2EzNy4yMSAzNy4yMSAwIDAgMCAzNy4yLTM3LjM0di03M2E5IDkgMCAwIDAgLTktOWgtMTNhOSA5IDAgMCAwIC04Ljg4IDkuMDJ6Ii8+PHBhdGggZD0ibTIxMS4xOCAzODAuMTJoLTczYTYuMzIgNi4zMiAwIDAgMSAtNi4zMi02LjMydi03M2E5IDkgMCAwIDAgLTktOWgtMTIuODZhOSA5IDAgMCAwIC05IDl2NzNhMzcuMjEgMzcuMjEgMCAwIDAgMzcuMiAzNy4yaDczYTkgOSAwIDAgMCA5LTl2LTEzYTkgOSAwIDAgMCAtOS4wMi04Ljg4eiIvPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iODEuMTMiLz48L2c+PC9nPjwvZz48L2c+PC9zdmc+";

const Message = {
  categoryName: {
    en: "Object Detection",
    hi: "वस्तु पहचान",
  },
  whenObjectDetected: {
    en: "when [OBJECT] detected",
    hi: "जब [OBJECT] का पता चला हो",
  },
  startObjectDetection: {
    en: "start object detection",
    hi: "वस्तु पहचान शुरू करें",
  },
  setObjectBbox: {
    en: "set box on object with x:[X] y:[Y] width:[WIDTH] height:[HEIGHT]",
    hi: "वस्तु पर बॉक्स सेट करें x:[X] y:[Y] चौड़ाई:[WIDTH] ऊँचाई:[HEIGHT]",
  },
  clearMark: {
    en: "clear set box on object",
    hi: "वस्तु पर सेट बॉक्स साफ़ करें",
  },
  object_name: {
    en: "object name",
    hi: "वस्तु का नाम",
  },
  object_detail: {
    en: "predict [prop] of object [object_no]",
    hi: "वस्तु [object_no] का [prop] अनुमान लगाएं",
  },
  videoToggle: {
    en: "set video [VIDEO_STATE]",
    hi: "वीडियो को [VIDEO_STATE] करें",
  },
  PROP_List: {
    en: ["Name", "X_Position", "Y_Position", "Width", "Height", "Confidence"],
    hi: ["नाम", "X_स्थिति", "Y_स्थिति", "चौड़ाई", "ऊँचाई", "विश्वसनीयता"],
  },
  OBJECT_LIST: {
    en: ["person", "car", "dog", "cat"],
    hi: ["व्यक्ति", "कार", "कुत्ता", "बिल्ली"],
  },
  VIDEO_MENU: {
    en: ["off", "on", "on-flipped"],
    hi: ["बंद", "चालू", "उल्टा चालू"],
  },
};

const AvailableLocales = ["en", "hi"];

class Scratch3ObjectDetectionBlocks {
  constructor(runtime) {
    this.runtime = runtime;
    this.videoTransparent = false;
    this.predictions = [];
    this.model = null;
    this.class_name = null;
    this.bbox = [];
    this.pred_score = null;
    this.class_info = null;

    // Performance controls
    this.detectionInterval = 150; // ms between inferences
    this._lastProcessTime = 0;
    this._inferenceBusy = false;
    this._detectionActive = false;
    this._modelLoaded = false;

    this._penSkinId = this.runtime.renderer.createPenSkin();
    this._penDrawableId = this.runtime.renderer.createDrawable(
      StageLayering.SPRITE_LAYER
    );
    this.runtime.renderer.updateDrawableProperties(this._penDrawableId, {
      skinId: this._penSkinId,
    });
    this.showAlert("Loading Object Detection model. Please wait...");

    (async () => {
    try {
        const loadedModel = await cocoSsd.load();
        this.model = {
            detect: async (input) => {
                try {
                    const preds = await loadedModel.detect(input);
                    return preds.map(p => ({
                        label: p.class,
                        x: p.bbox[0],
                        y: p.bbox[1],
                        width: p.bbox[2],
                        height: p.bbox[3],
                        confidence: p.score,
                    }));
                } catch (err) {
                    console.warn('coco-ssd detect failed', err);
                    return [];
                }
            }
        };
        this._modelLoaded = true;
        this.closeAlert();
        console.log('coco-ssd model loaded successfully');
    } catch (err) {
        console.warn('Failed to load coco-ssd model:', err);
        this.closeAlert();
    }
})();
  }

  get VIDEO_MENU() {
    return [
      { text: "off", value: "off" },
      { text: "on", value: "on" },
      { text: "on-flipped", value: "on-flipped" },
    ];
  }

  get OBJECT_MENU() {
    return [
      { text: "1", value: 1 },
      { text: "2", value: 2 },
      { text: "3", value: 3 },
      { text: "4", value: 4 },
      { text: "5", value: 5 },
      { text: "6", value: 6 },
      { text: "7", value: 7 },
    ];
  }

  get EXTENSION_ID() {
    return "objectDetection";
  }

  _loop() {
    if (!this._detectionActive) return; // Exit if detection is not active

    requestAnimationFrame(() => this._loop());

    const frame = this.runtime.ioDevices.video.getFrame({
      format: Video.FORMAT_IMAGE_DATA,
      dimensions: [DefaultStageWidth, DefaultStageHeight],
      cacheTimeout: this.runtime.currentStepTime,
    });

    const now = performance.now();
    if (
      frame &&
      this.model &&
      this._modelLoaded &&
      !this._inferenceBusy &&
      now - this._lastProcessTime >= this.detectionInterval
    ) {
      this._inferenceBusy = true;
      this._lastProcessTime = now;
      this.model
        .detect(frame)
        .then((predictions) => {
          // console.log(predictions);
          this.predictions = predictions;
          // this.object_name = predictions[0].label;

          // Clear previous drawings
          this.runtime.renderer.penClear(this._penSkinId);
          this.runtime.renderer.penClear(this._penSkinId);

          predictions.forEach((prediction) => {
            const { label, x, y, width, height, confidence } = prediction;
            if (label) {
              // Apply scaling to coordinates

              // Adjust the coordinates for scaling
              const topLeftX = -1 * (240 - x);
              const topLeftY = 180 - y;
              const topRightX = -1 * (240 - (x + width));
              const topRightY = 180 - y;
              const bottomLeftX = -1 * (240 - x);
              const bottomLeftY = 180 - (y + height);
              const bottomRightX = -1 * (240 - (x + width));
              const bottomRightY = 180 - (y + height);

              this.runtime.renderer.penPoint(
                this._penSkinId,
                {
                  color: [120, 237, 57],
                  diameter: 10,
                },
                topLeftX + 10,
                topLeftY + 10
              );

              // Use renderer to draw the bounding box (rectangle)
              this.runtime.renderer.penLine(
                this._penSkinId,
                MakerAttributes,
                topLeftX,
                topLeftY,
                topRightX,
                topRightY
              );
              this.runtime.renderer.penLine(
                this._penSkinId,
                MakerAttributes,
                topRightX,
                topRightY,
                bottomRightX,
                bottomRightY
              );
              this.runtime.renderer.penLine(
                this._penSkinId,
                MakerAttributes,
                bottomRightX,
                bottomRightY,
                bottomLeftX,
                bottomLeftY
              );
              this.runtime.renderer.penLine(
                this._penSkinId,
                MakerAttributes,
                bottomLeftX,
                bottomLeftY,
                topLeftX,
                topLeftY
              );
            }
          });

          const detectedObject = "person"; // Example, you can change this dynamically
          if (
            predictions.some(
              (prediction) => prediction.label === detectedObject
            )
          ) {
            this.runtime.emit("OBJECT_DETECTED", detectedObject);
          }
        })
        .catch((error) => {
          console.error("Error during object detection:", error);
        })
        .finally(() => {
          this._inferenceBusy = false;
        });
    }
  }

  getInfo() {
    return [
      {
        id: "objectDetection",
        blockIconURI: blockIconURI,
        color1: "#4CB0C7",
        color2: "#7E792D",
        name: formatMessage({
          id: "objectDetection.categoryName",
          default: "Object Detection",
          description: "Name of object detection extension",
        }),
        blocks: [
          {
            opcode: "objectsCount",
            blockType: BlockType.REPORTER,
            text: "objects count",
          },
          {
            opcode: "whenObjectDetected",
            text: formatMessage({
              id: "objectDetection.whenObjectDetected",
              default: "when [OBJECT] detected",
              description: "Triggered when a specific object is detected",
            }),
            blockType: BlockType.HAT,
            arguments: {
              OBJECT: {
                type: ArgumentType.STRING,
                menu: "OBJECT_LIST",
                defaultValue: "person",
              },
            },
          },
          {
            opcode: "hasObject",
            blockType: BlockType.BOOLEAN,
            text: "has object [LABEL]?",
            arguments: {
              LABEL: { type: ArgumentType.STRING, defaultValue: "person" },
            },
          },
          {
            opcode: "countLabel",
            blockType: BlockType.REPORTER,
            text: "count of label [LABEL]",
            arguments: {
              LABEL: { type: ArgumentType.STRING, defaultValue: "person" },
            },
          },
          {
            opcode: "startObjectDetection",
            text: formatMessage({
              id: "objectDetection.startObjectDetection",
              default: "start object detection",
              description: "Starts object detection loop",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "stopObjectDetection",
            text: formatMessage({
              id: "objectDetection.stopObjectDetection",
              default: "stop object detection",
              description: "Stops object detection and clears the canvas",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "clearMark",
            text: formatMessage({
              id: "objectDetection.clearMark",
              default: "clear set box on object",
              description: "Clear set box on object",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "object_name",
            blockType: BlockType.REPORTER,
            text: formatMessage({
              id: "objectDetection.object_name",
              default: "object name",
              description: "Returns the name of the detected object",
            }),
          },
          {
            opcode: "objectCenterAxis",
            blockType: BlockType.REPORTER,
            text: "object [OBJECT_NO] center [AXIS]",
            arguments: {
              OBJECT_NO: {
                type: ArgumentType.NUMBER,
                menu: "OBJECT_Number",
                defaultValue: 1,
              },
              AXIS: {
                type: ArgumentType.STRING,
                menu: "axisMenu",
                defaultValue: "x",
              },
            },
          },
          {
            opcode: "objectArea",
            blockType: BlockType.REPORTER,
            text: "area of object [OBJECT_NO]",
            arguments: {
              OBJECT_NO: {
                type: ArgumentType.NUMBER,
                menu: "OBJECT_Number",
                defaultValue: 1,
              },
            },
          },
          {
            opcode: "isObjectInsideRect",
            blockType: BlockType.BOOLEAN,
            text: "object [OBJECT_NO] inside rect x[X] y[Y] w[W] h[H]?",
            arguments: {
              OBJECT_NO: {
                type: ArgumentType.NUMBER,
                menu: "OBJECT_Number",
                defaultValue: 1,
              },
              X: { type: ArgumentType.NUMBER, defaultValue: -50 },
              Y: { type: ArgumentType.NUMBER, defaultValue: -30 },
              W: { type: ArgumentType.NUMBER, defaultValue: 100 },
              H: { type: ArgumentType.NUMBER, defaultValue: 60 },
            },
          },
          {
            opcode: "object_detail",
            blockType: BlockType.REPORTER,
            text: formatMessage({
              id: "objectDetection.object_detail",
              default: "predict [prop] of object [object_no]",
              description: "Returns the predict info of object",
            }),
            arguments: {
              prop: {
                type: ArgumentType.STRING,
                menu: "PROP_List",
                defaultValue: "Name",
              },
              object_no: {
                type: ArgumentType.NUMBER,
                menu: "OBJECT_Number",
                defaultValue: 1,
              },
            },
          },
          {
            opcode: "videoToggle",
            blockType: BlockType.COMMAND,
            text: formatMessage({
              id: "objectDetection.videoToggle",
              default: "set video [VIDEO_STATE]",
              description: "Toggle video",
            }),
            arguments: {
              VIDEO_STATE: {
                type: ArgumentType.STRING,
                menu: "videoMenu",
                defaultValue: "off",
              },
            },
          },
          {
            opcode: "setDetectionInterval",
            blockType: BlockType.COMMAND,
            text: "set detection interval to [INTERVAL] ms",
            arguments: {
              INTERVAL: {
                type: ArgumentType.STRING,
                menu: "intervalMenu",
                defaultValue: "150",
              },
            },
          },
          {
            opcode: "setVideoTransparency",
            text: formatMessage({
              id: "videoSensing.setVideoTransparency",
              default: "set video transparency to [TRANSPARENCY]",
              description: "Controls transparency of the video preview layer",
            }),
            arguments: {
              TRANSPARENCY: {
                type: ArgumentType.NUMBER,
                defaultValue: 50,
              },
            },
          },
        ],
        menus: {
          OBJECT_LIST: ["person", "car", "dog", "cat"],
          PROP_List: [
            "Name",
            "X_Position",
            "Y_Position",
            "Width",
            "Height",
            "Confidence",
          ],
          OBJECT_Number: this.OBJECT_MENU,
          videoMenu: {
            acceptReporters: false,
            items: this.VIDEO_MENU,
          },
          axisMenu: {
            acceptReporters: false,
            items: [
              { text: "x", value: "x" },
              { text: "y", value: "y" },
            ],
          },
          intervalMenu: {
            acceptReporters: true,
            items: [
              { text: "50ms", value: "50" },
              { text: "100ms", value: "100" },
              { text: "150ms", value: "150" },
              { text: "200ms", value: "200" },
              { text: "300ms", value: "300" },
            ],
          },
        },
      },
    ];
  }

  whenObjectDetected(args, util) {
    const detectedObject = args.OBJECT;
    console.log("Detected : ", detectedObject);
  }

  setVideoTransparency(args) {
    const transparency = Cast.toNumber(args.TRANSPARENCY);
    this.globalVideoTransparency = transparency;
    this.runtime.ioDevices.video.setPreviewGhost(transparency);
  }

  videoToggle(args) {
    let state = args.VIDEO_STATE;
    if (state === "off") {
      this.globalVideoTransparency = 100;
      this.runtime.ioDevices.video.setPreviewGhost(100);
      this.videoEnabled = false;
    } else {
      this.globalVideoTransparency = 0;
      this.runtime.ioDevices.video.setPreviewGhost(0);
      this.runtime.ioDevices.video.mirror = state === "on";
      this.videoEnabled = true;
    }
  }

  setDetectionInterval(args) {
    const val = parseInt(String(args.INTERVAL), 10);
    if (!isNaN(val) && val >= 30 && val <= 1000) {
      this.detectionInterval = val;
    }
  }

  object_name() {
    if (
      this.predictions &&
      this.predictions.length > 0 &&
      this.predictions[0]
    ) {
      let name = this.predictions[0].label;
      return name;
    } else {
      return "No object detected yet";
    }
  }

  object_detail(args) {
    if (this.predictions && this.predictions.length > 0) {
      const objectIndex = args.object_no - 1;
      const object_info = this.predictions[objectIndex];

      if (!object_info) {
        return `No object found at position ${args.object_no}`;
      }

      if (args.prop === "Name") {
        this.class_info = object_info.label;
      } else if (args.prop === "X_Position") {
        this.class_info = object_info.x;
      } else if (args.prop === "Y_Position") {
        this.class_info = object_info.y;
      } else if (args.prop === "Width") {
        this.class_info = object_info.width;
      } else if (args.prop === "Height") {
        this.class_info = object_info.height;
      } else if (args.prop === "Confidence") {
        this.class_info = object_info.confidence;
      } else {
        console.log("no input");
        return "Invalid property";
      }
      return this.class_info;
    } else {
      return "No object detected yet";
    }
  }

  objectsCount() {
    return Array.isArray(this.predictions) ? this.predictions.length : 0;
  }

  hasObject(args) {
    const label = String(args.LABEL || "").toLowerCase();
    if (!Array.isArray(this.predictions)) return false;
    return this.predictions.some(
      (p) => String(p.label || "").toLowerCase() === label
    );
  }

  countLabel(args) {
    const label = String(args.LABEL || "").toLowerCase();
    if (!Array.isArray(this.predictions)) return 0;
    return this.predictions.reduce(
      (acc, p) => acc + (String(p.label || "").toLowerCase() === label ? 1 : 0),
      0
    );
  }

  objectCenterAxis(args) {
    const idx = (parseInt(args.OBJECT_NO, 10) || 1) - 1;
    const axis = String(args.AXIS || "x").toLowerCase();
    const obj = Array.isArray(this.predictions) ? this.predictions[idx] : null;
    if (!obj) return "";
    const cx = obj.x + obj.width / 2;
    const cy = obj.y + obj.height / 2;
    const toX = (x) =>
      this.runtime.ioDevices.video.mirror === false ? -1 * (240 - x) : 240 - x;
    const toY = (y) => 180 - y;
    return axis === "x" ? toX(cx) : toY(cy);
  }

  objectArea(args) {
    const idx = (parseInt(args.OBJECT_NO, 10) || 1) - 1;
    const obj = Array.isArray(this.predictions) ? this.predictions[idx] : null;
    if (!obj) return "";
    return obj.width * obj.height;
  }

  isObjectInsideRect(args) {
    const idx = (parseInt(args.OBJECT_NO, 10) || 1) - 1;
    const obj = Array.isArray(this.predictions) ? this.predictions[idx] : null;
    if (!obj) return false;
    const cx = obj.x + obj.width / 2;
    const cy = obj.y + obj.height / 2;
    const toX = (x) =>
      this.runtime.ioDevices.video.mirror === false ? -1 * (240 - x) : 240 - x;
    const toY = (y) => 180 - y;
    const sx = toX(cx);
    const sy = toY(cy);
    const X = Number(args.X),
      Y = Number(args.Y),
      W = Number(args.W),
      H = Number(args.H);
    const left = X;
    const right = X + W;
    const bottom = Y;
    const top = Y + H;
    return sx >= left && sx <= right && sy >= bottom && sy <= top;
  }

  startObjectDetection() {
    if (this.runtime.ioDevices.video) {
      this.runtime.ioDevices.video.enableVideo();
      this.runtime.ioDevices.video.setPreviewGhost(
        this.globalVideoTransparency
      );
    }
    this._detectionActive = true;
    this._loop();
  }

  stopObjectDetection() {
    this._detectionActive = false;
    this.runtime.renderer.penClear(this._penSkinId);
  }

  clearMark() {
    this.runtime.renderer.penClear(this._penSkinId);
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
  setLocale() {
    const locale = formatMessage.setup().locale;
    if (AvailableLocales.indexOf(locale) !== -1) {
      return locale;
    } else if (locale.startsWith("hi")) {
      return "hi";
    } else {
      return "en";
    }
  }
}

module.exports = Scratch3ObjectDetectionBlocks;
