const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const Cast = require("../../util/cast");
const formatMessage = require("format-message");
// NOTE: MediaPipe is loaded dynamically via CDN scripts to avoid Node.js module resolution issues

const icon =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAdVBMVEVHcEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDcP9Ecf8sSqklP5AjOoUbLGcTIUo9ZukNFjM4XtcIDiAeM3UEBxAXJ1kzVcPjn5N9AAAAF3RSTlMATBL10qIKGH7G1eBiJ7aN7Pn3Nm9TQFWkHTEAAAJcSURBVEjHxZbXkqswDEAJoYMpASKbFDr//4lXctjFBJMlT1cPGSbWGclqluGeVLk6xkac60rFNU7peZHMcreIa2WKSnoyTmdQJNQhoapxlsglsGYJYhXJi4IREi/nlxkJmPkryhW8FK1G+LWcsmBGLPPNFUmWF+lpvjqw9EhuB75nGjZA0wEUB5Bc3jZxELk9ALwDiC0Dk+bHEccH6BuA6Dukev4HBFOar5AMgs9IgSlNX8bMALKTcbXC+COSp3NpERKH1tVwXHdVihvEA+gwgsmrRF132x4bJMGg3wHsjabJZvwowjwrDOPIPI7k1qt9YnYYYT99h7E76liB6nc8x1I/ipioN9aoEDKJjAABpqPCf2x7J2JlBsPUYkclSA9VJd3s2htAlqE1HeLEAE+OGmlJVng/IFGJtiG0qbV5wU4fpho1/ACtCD7dqlZw0Y5dN7ZCi5CZkVeD9AgRgcI5F7yu8VuLvG7DKWrSyiL4vYNQ0B6CIgBDqyJ8FzEiCpGoOhjunB9DXKyaXvC2mvhRxMDGaNr52m9I/9MvxrbSblt9kvFtbPxKQlnTMILyVSoJWRp5z4yYBpyeSyOr4wLNdBozdHvfXMaFOpTITK/3Sx1Kq9GHQRumdzOCqpXtTUvKzfPNNVkRyf6ALc/k2qrE6id13oeZnFBLK4yoMSdZ9GmMu9gE8KhfJYC/UyOftI+Tn/nUh7e2RqSeHtRAtvnHw8di2ffNOD4bAs6e8+eLbHqpsk34pe5J2qwKeRLINSVL5dDVrAqahcS9RoVXlMzZWUi+Xnu+X66+X+H+AT8NbL3+Wn9+AAAAAElFTkSuQmCC";

const Message = {
  handDetection_Name: { en: "Hand Detection", hi: "हैंड डिटेक्शन" },
  startHandDetection: {
    en: "start hand detection",
    hi: "हाथ से पता लगाना प्रारंभ करें",
  },
  stopHandDtection: {
    en: "stop hand detection",
    hi: "हाथ का पता लगाना बंद करो",
  },
  getX: {
    en: "get x-axis of [LANDMARK]",
    hi: "[LANDMARK] का x-अक्ष प्राप्त करें",
  },
  getY: {
    en: "get y-axis of [LANDMARK]",
    hi: "[LANDMARK] का y-अक्ष प्राप्त करें",
  },
  getZ: {
    en: "get z-axis of [LANDMARK]",
    hi: "[LANDMARK] का z-अक्ष प्राप्त करें",
  },
  videoToggle: {
    en: "turn video [VIDEO_STATE]",
    hi: "वीडियो को [VIDEO_STATE] करें",
  },
  setRatio: { en: "set ratio to [RATIO]", hi: "अनुपात को [RATIO] पर सेट करें" },
  setInterval: {
    en: "set detection interval to [INTERVAL] ms",
    hi: "डिटेक्शन अंतराल को [INTERVAL] ms पर सेट करें",
  },
  on: { en: "on", hi: "चालू" },
  off: { en: "off", hi: "बंद" },
  video_on_flipped: { en: "on flipped", hi: "उल्टा चालू" },
  please_wait: {
    en: "Initializing hand detection...",
    hi: "हाथ का पता लगाना शुरू किया जा रहा है...",
  },
  landmarks: [
    { en: "wrist", hi: "कलाई" },
    { en: "thumb base", hi: "अंगूठे का मूल" },
    { en: "thumb joint 2", hi: "अंगूठे का दूसरा जोड़" },
    { en: "thumb joint 1", hi: "अंगूठे का पहला जोड़" },
    { en: "thumb tip", hi: "अंगूठे की नोक" },
    { en: "index joint 3", hi: "तर्जनी का तीसरा जोड़" },
    { en: "index joint 2", hi: "तर्जनी का दूसरा जोड़" },
    { en: "index joint 1", hi: "तर्जनी का पहला जोड़" },
    { en: "index tip", hi: "तर्जनी की नोक" },
    { en: "middle joint 3", hi: "मध्यमा का तीसरा जोड़" },
    { en: "middle joint 2", hi: "मध्यमा का दूसरा जोड़" },
    { en: "middle joint 1", hi: "मध्यमा का पहला जोड़" },
    { en: "middle tip", hi: "मध्यमा की नोक" },
    { en: "ring joint 3", hi: "अनामिका का तीसरा जोड़" },
    { en: "ring joint 2", hi: "अनामिका का दूसरा जोड़" },
    { en: "ring joint 1", hi: "अनामिका का पहला जोड़" },
    { en: "ring tip", hi: "अनामिका की नोक" },
    { en: "pinky joint 3", hi: "कनिष्ठा का तीसरा जोड़" },
    { en: "pinky joint 2", hi: "कनिष्ठा का दूसरा जोड़" },
    { en: "pinky joint 1", hi: "कनिष्ठा का पहला जोड़" },
    { en: "pinky tip", hi: "कनिष्ठा की नोक" },
  ],
};

const AvailableLocales = ["en", "hi"];

class Scratch3MediapipeHandposeBlocks {
  constructor(runtime) {
    this.runtime = runtime;
    this.landmarks = [];
    this.ratio = 0.75;
    this._locale = this.setLocale();
    this.hands = null;
    this.camera = null;
    this.videoEnabled = false;
    this.processingEnabled = false;
    this.popupElement = null;
    this.video = null;
    this.detectionInterval = 100; // Process every 100ms (10 FPS) for better performance
    this._lastProcessTime = 0;
    this._modelLoaded = false;
    this._scriptsLoaded = false;

    // Load scripts in constructor but wait for video before loading model
    this._loadScripts();
  }

  // Load MediaPipe scripts once (in constructor)
  async _loadScripts() {
    try {
      // Helper to load scripts only once
      const loadScript = (src) =>
        new Promise((resolve, reject) => {
          const existing = document.querySelector(`script[src="${src}"]`);
          if (existing) return resolve();
          const s = document.createElement("script");
          s.src = src;
          s.async = true;
          s.onload = () => resolve();
          s.onerror = (e) => reject(new Error(`Failed to load ${src}`));
          document.head.appendChild(s);
        });

      // Helper to mask Node process for MediaPipe
      const hideProcess = () => {
        if (typeof globalThis !== "undefined" && globalThis.process) {
          try {
            globalThis.process.versions = undefined;
          } catch (_) {}
        }
        if (typeof window !== "undefined" && window.process) {
          try {
            window.process.versions = undefined;
          } catch (_) {}
        }
      };

      // Load MediaPipe scripts once (still need these from CDN for the API)
      if (!this._scriptsLoaded) {
        hideProcess();
        await loadScript(
          "https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"
        );
        await loadScript(
          "https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js"
        );
        this._scriptsLoaded = true;
        console.log("MediaPipe scripts loaded");
      }
    } catch (error) {
      console.error("Failed to load MediaPipe scripts:", error);
    }
  }

  async _probeLocalAsset(url) {
    try {
      const res = await fetch(url, { method: "HEAD" });
      return !!res && res.ok;
    } catch (_) {
      return false;
    }
  }

  // Initialize MediaPipe model (called when video is ready)
  async _initializeModel() {
    try {
      this.showAlert("Loading Hand Detection Model...");

      // Wait for scripts to load if still loading
      while (!this._scriptsLoaded) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      // Initialize MediaPipe Hands model
      if (!this.hands) {
        // Prefer local assets if reachable, otherwise fallback to CDN
        const basePath =
          "./static/extensions/scratch3_handpose2scratch/mediapipe_asset";
        const canLocal = await this._probeLocalAsset(
          `${basePath}/hands_solution_wasm_bin.wasm`
        );

        this.hands = new window.Hands({
          locateFile: canLocal
            ? (file, base) => `${basePath}/${file}`
            : (file, base) =>
                `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        console.log(
          canLocal
            ? "Using local MediaPipe assets"
            : "Using CDN for MediaPipe assets"
        );

        await this.hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        this._modelLoaded = true;
      }

      this.closeAlert();
      console.log("Hand detection model loaded successfully");
    } catch (error) {
      console.error("Model initialization error:", error);
      this.closeAlert();
      this.showAlert(
        "Failed to load hand detection model. Check if local assets are available."
      );
      setTimeout(() => this.closeAlert(), 3000);
    }
  }

  get LANDMARK_MENU() {
    return Array.from({ length: 21 }, (_, i) => ({
      text: `${Message.landmarks[i][this._locale]} (${i + 1})`,
      value: String(i + 1),
    }));
  }

  get EXTENSION_ID() {
    return "mediapipehandpose";
  }

  get VIDEO_MENU() {
    return [
      { text: Message.off[this._locale], value: "off" },
      { text: Message.on[this._locale], value: "on" },
      { text: Message.video_on_flipped[this._locale], value: "on-flipped" },
    ];
  }

  get RATIO_MENU() {
    return ["0.5", "0.75", "1", "1.5", "2.0"].map((value) => ({
      text: value,
      value,
    }));
  }

  get INTERVAL_MENU() {
    return ["50", "100", "150", "200", "300"].map((value) => ({
      text: `${value}ms`,
      value,
    }));
  }

  getInfo() {
    return [
      {
        id: this.EXTENSION_ID,
        name: Message.handDetection_Name[this._locale],
        blockIconURI: icon,
        color1: "#9e76e3",
        color2: "#9e76e3",
        blocks: [
          {
            opcode: "startHandDetection",
            blockType: BlockType.COMMAND,
            text: Message.startHandDetection[this._locale],
          },
          {
            opcode: "stopHandDetection",
            blockType: BlockType.COMMAND,
            text: Message.stopHandDtection[this._locale],
          },
          {
            opcode: "handCount",
            blockType: BlockType.REPORTER,
            text: "hand count",
          },
          {
            opcode: "landmarkSpeed",
            blockType: BlockType.REPORTER,
            text: "speed of [LANDMARK] [AXIS]",
            arguments: {
              LANDMARK: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "1",
              },
              AXIS: {
                type: ArgumentType.STRING,
                menu: "axisMenu",
                defaultValue: "x",
              },
            },
          },
          {
            opcode: "distanceBetweenLandmarks",
            blockType: BlockType.REPORTER,
            text: "distance between [LANDMARK_A] and [LANDMARK_B]",
            arguments: {
              LANDMARK_A: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "1",
              },
              LANDMARK_B: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "9",
              },
            },
          },
          {
            opcode: "angleAtJoint",
            blockType: BlockType.REPORTER,
            text: "angle at [CENTER] with A[LANDMARK_A] B[LANDMARK_B]",
            arguments: {
              CENTER: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "5",
              },
              LANDMARK_A: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "6",
              },
              LANDMARK_B: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "8",
              },
            },
          },
          {
            opcode: "isPinching",
            blockType: BlockType.BOOLEAN,
            text: "pinching?",
          },
          {
            opcode: "isHandOpen",
            blockType: BlockType.BOOLEAN,
            text: "hand open?",
          },
          {
            opcode: "getX",
            blockType: BlockType.REPORTER,
            text: Message.getX[this._locale],
            arguments: {
              LANDMARK: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "getY",
            blockType: BlockType.REPORTER,
            text: Message.getY[this._locale],
            arguments: {
              LANDMARK: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "getZ",
            blockType: BlockType.REPORTER,
            text: Message.getZ[this._locale],
            arguments: {
              LANDMARK: {
                type: ArgumentType.STRING,
                menu: "landmark",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "videoToggle",
            blockType: BlockType.COMMAND,
            text: Message.videoToggle[this._locale],
            arguments: {
              VIDEO_STATE: {
                type: ArgumentType.STRING,
                menu: "videoMenu",
                defaultValue: "off",
              },
            },
          },
          {
            opcode: "setRatio",
            blockType: BlockType.COMMAND,
            text: Message.setRatio[this._locale],
            arguments: {
              RATIO: {
                type: ArgumentType.STRING,
                menu: "ratioMenu",
                defaultValue: "0.75",
              },
            },
          },
          {
            opcode: "setInterval",
            blockType: BlockType.COMMAND,
            text: Message.setInterval[this._locale],
            arguments: {
              INTERVAL: {
                type: ArgumentType.STRING,
                menu: "intervalMenu",
                defaultValue: "100",
              },
            },
          },
        ],
        menus: {
          landmark: { acceptReporters: true, items: this.LANDMARK_MENU },
          videoMenu: { acceptReporters: true, items: this.VIDEO_MENU },
          ratioMenu: { acceptReporters: true, items: this.RATIO_MENU },
          intervalMenu: { acceptReporters: true, items: this.INTERVAL_MENU },
          axisMenu: {
            acceptReporters: false,
            items: [
              { text: "x", value: "x" },
              { text: "y", value: "y" },
            ],
          },
        },
      },
    ];
  }

  async startHandDetection() {
    try {
      // Enable video first
      await this.runtime.ioDevices.video.enableVideo();

      // Get video reference
      this.video = this.runtime.ioDevices.video.provider.video;

      if (!this.video) {
        throw new Error("Video element not available");
      }

      // Set video properties
      this.video.width = 480;
      this.video.height = 360;
      this.video.autoplay = true;

      // Load model if not already loaded (with video available)
      if (!this._modelLoaded) {
        await this._initializeModel();
      }

      if (!this.hands) {
        throw new Error("Hand detection model not loaded");
      }

      // Set up results handler (only once)
      if (!this.hands.onResults._initialized) {
        this.hands.onResults((results) => {
          if (results.multiHandLandmarks && results.multiHandLandmarks[0]) {
            this.landmarks = results.multiHandLandmarks[0].map((lm) => [
              lm.x * this.video.width,
              lm.y * this.video.height,
              lm.z * this.video.width,
            ]);
          } else {
            this.landmarks = [];
          }
        });
        this.hands.onResults._initialized = true;
      }

      // Initialize camera with frame rate control
      this.camera = new window.Camera(this.video, {
        onFrame: async () => {
          if (this.processingEnabled) {
            const now = Date.now();
            // Only process frames at specified interval (default 100ms = 10 FPS)
            if (now - this._lastProcessTime >= this.detectionInterval) {
              this._lastProcessTime = now;
              try {
                await this.hands.send({ image: this.video });
              } catch (error) {
                console.error("Frame processing error:", error);
              }
            }
          }
        },
        width: 480,
        height: 360,
      });

      // Start camera and processing
      await this.camera.start();
      this.processingEnabled = true;
      this.videoEnabled = true;

      console.log("Hand detection started successfully");
    } catch (error) {
      console.error("Hand detection start error:", error);
      this.showAlert("Failed to start detection. Check camera permissions.");
      this.stopHandDetection();
      setTimeout(() => this.closeAlert(), 3000);
    }
  }

  stopHandDetection() {
    this.processingEnabled = false;
    this.videoEnabled = false;
    this.landmarks = [];

    // Clean up camera resources
    if (this.camera) {
      try {
        this.camera.stop();
      } catch (error) {
        console.warn("Camera stop error:", error);
      }
      this.camera = null;
    }

    // Clean up video resources
    if (this.video) {
      try {
        this.video.srcObject = null;
      } catch (error) {
        console.warn("Video cleanup error:", error);
      }
    }

    // Disable video through runtime
    try {
      this.runtime.ioDevices.video.disableVideo();
    } catch (error) {
      console.warn("Video disable error:", error);
    }

    // Keep model loaded for instant restart
    // this.hands is NOT set to null, allowing instant restarts
    console.log(
      "Hand detection stopped (model kept in memory for instant restart)"
    );
  }

  getX(args) {
    const index = parseInt(args.LANDMARK, 10) - 1;
    if (!this.landmarks[index]) return 0;
    const centerX = this.video.width / 2;
    const x = (this.landmarks[index][0] - centerX) * this.ratio;
    return this.runtime.ioDevices.video.mirror ? -x : x;
  }

  getY(args) {
    const index = parseInt(args.LANDMARK, 10) - 1;
    if (!this.landmarks[index]) return 0;
    const centerY = this.video.height / 2;
    return -(this.landmarks[index][1] - centerY) * this.ratio;
  }

  getZ(args) {
    const landmarkIndex = parseInt(args.LANDMARK, 10) - 1;
    if (!this.landmarks[landmarkIndex]) return 0;

    // Original MediaPipe Z value (in meters)
    const mediaPipeZ = this.landmarks[landmarkIndex][2] / this.ratio; // Remove previous scaling

    // Convert meters to centimeters and amplify
    const scaledZ = mediaPipeZ * 10000 * 5; // 1m = 100cm, multiplied by 5 for better range

    // Map to 0-50 scale where 0 = closest, 50 = farthest
    const clampedZ = Math.min(Math.max(scaledZ + 25, 0), 100);

    return Math.round(clampedZ);
  }

  // Utility helpers for landmark-based features
  _toStageX(px) {
    const centerX = this.video ? this.video.width / 2 : 240;
    const x = (px - centerX) * this.ratio;
    return this.runtime.ioDevices.video.mirror ? -x : x;
  }
  _toStageY(py) {
    const centerY = this.video ? this.video.height / 2 : 180;
    return -(py - centerY) * this.ratio;
  }

  handCount() {
    return this.landmarks && this.landmarks.length ? 1 : 0;
  }

  _initVelState() {
    if (!this._velState) this._velState = { lastT: 0, parts: new Map() };
  }

  landmarkSpeed(args) {
    this._initVelState();
    const idx = parseInt(args.LANDMARK, 10) - 1;
    const axis = String(args.AXIS || "x").toLowerCase();
    if (!this.landmarks[idx]) return "";

    const now = performance.now();
    const dtMs = now - (this._velState.lastT || now);
    this._velState.lastT = now;
    const dt = dtMs > 0 ? dtMs / 1000 : 0.016;

    const sx = this._toStageX(this.landmarks[idx][0]);
    const sy = this._toStageY(this.landmarks[idx][1]);

    const key = `lm:${idx}`;
    const prev = this._velState.parts.get(key) || {
      x: sx,
      y: sy,
      vx: 0,
      vy: 0,
    };

    const alpha = 0.5;
    const instVx = dt > 0 ? (sx - prev.x) / dt : 0;
    const instVy = dt > 0 ? (sy - prev.y) / dt : 0;
    const vx = alpha * instVx + (1 - alpha) * prev.vx;
    const vy = alpha * instVy + (1 - alpha) * prev.vy;

    this._velState.parts.set(key, { x: sx, y: sy, vx, vy });
    return axis === "x" ? vx : vy;
  }

  distanceBetweenLandmarks(args) {
    const a = parseInt(args.LANDMARK_A, 10) - 1;
    const b = parseInt(args.LANDMARK_B, 10) - 1;
    if (!this.landmarks[a] || !this.landmarks[b]) return "";
    const ax = this.landmarks[a][0];
    const ay = this.landmarks[a][1];
    const bx = this.landmarks[b][0];
    const by = this.landmarks[b][1];
    const dx = ax - bx;
    const dy = ay - by;
    return Math.sqrt(dx * dx + dy * dy) * this.ratio;
  }

  angleAtJoint(args) {
    const cIdx = parseInt(args.CENTER, 10) - 1;
    const aIdx = parseInt(args.LANDMARK_A, 10) - 1;
    const bIdx = parseInt(args.LANDMARK_B, 10) - 1;
    if (!this.landmarks[cIdx] || !this.landmarks[aIdx] || !this.landmarks[bIdx])
      return "";
    const c = { x: this.landmarks[cIdx][0], y: this.landmarks[cIdx][1] };
    const a = { x: this.landmarks[aIdx][0], y: this.landmarks[aIdx][1] };
    const b = { x: this.landmarks[bIdx][0], y: this.landmarks[bIdx][1] };
    const v1x = a.x - c.x;
    const v1y = a.y - c.y;
    const v2x = b.x - c.x;
    const v2y = b.y - c.y;
    const dot = v1x * v2x + v1y * v2y;
    const m1 = Math.hypot(v1x, v1y);
    const m2 = Math.hypot(v2x, v2y);
    if (m1 === 0 || m2 === 0) return 0;
    const cos = Math.max(-1, Math.min(1, dot / (m1 * m2)));
    return (Math.acos(cos) * 180) / Math.PI;
  }

  isPinching() {
    // Thumb tip (4) and Index tip (8)
    if (!this.landmarks[4] || !this.landmarks[8]) return false;
    const dx = this.landmarks[4][0] - this.landmarks[8][0];
    const dy = this.landmarks[4][1] - this.landmarks[8][1];
    const d = Math.sqrt(dx * dx + dy * dy);
    return d * this.ratio < 25; // threshold in stage px; tune as needed
  }

  isHandOpen() {
    // Heuristic: average distance of fingertips to wrist greater than threshold
    if (!this.landmarks[0]) return false;
    const wrist = { x: this.landmarks[0][0], y: this.landmarks[0][1] };
    const tips = [4, 8, 12, 16, 20]
      .filter((i) => !!this.landmarks[i])
      .map((i) => ({
        x: this.landmarks[i][0],
        y: this.landmarks[i][1],
      }));
    if (!tips.length) return false;
    const avg =
      tips.reduce(
        (acc, p) => acc + Math.hypot(p.x - wrist.x, p.y - wrist.y),
        0
      ) / tips.length;
    return avg * this.ratio > 80; // tune threshold as needed
  }

  videoToggle(args) {
    const state = args.VIDEO_STATE;
    if (state === "off") {
      this.stopHandDetection();
    } else {
      this.runtime.ioDevices.video.mirror = state === "on-flipped";
      this.startHandDetection();
    }
  }

  setRatio(args) {
    this.ratio = Math.max(0.1, Math.min(5, parseFloat(args.RATIO) || 0.75));
  }

  setInterval(args) {
    const interval = parseInt(args.INTERVAL, 10);
    if (interval >= 10 && interval <= 1000) {
      this.detectionInterval = interval;
      console.log(`Detection interval set to ${interval}ms`);
    }
  }

  setLocale() {
    const locale = formatMessage.setup().locale;
    return AvailableLocales.includes(locale) ? locale : "en";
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
      document.body.removeChild(this.popupElement);
      this.popupElement = null;
    }
  }
}

module.exports = Scratch3MediapipeHandposeBlocks;
