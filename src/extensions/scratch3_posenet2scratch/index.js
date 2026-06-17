const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const Cast = require("../../util/cast");
// const ml5 = require("ml5");
const poseDetection = require("@tensorflow-models/pose-detection");
const StageLayering = require("../../engine/stage-layering");
console.log("poseDetection");

const blockIconURI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAq1BMVEVHcExvfspodsdvfsp6iM53hc1ygctkc8Z6iM5vfspreshiccVod8dldMZldMZqechqech6ic5vfspjcsV9i89mdcZ5h855iM1+jM9+jM////91hMx4h81pd8djcsZmdMZ7ic5se8lufcl0gstygMtqechvfsphcMV3hcxndsdygctwf8p6iM6vt+F9i8/Dyemcptv3+Pzu8Pm1vOSDkNHZ3fHo6veQm9bL0OwNaY6pAAAAGnRSTlMABasTp+hBycljl+3tOXsrHYgG+O/eNXUrHh5nPuoAAAK9SURBVEjHhdbZeqowEADgGPa1VWs9leLCpoAsgqjv/2QnIawJ2LnO/4XMTCYAQAcnbnlZuF5/fwWZ34oc+CMW30v563g8YoHichHk5ffiHRB5vH4gLMtyBV6cRf/4r5QRyESC+jEJVoqQTgrXjSJBWbGCW6bzwos9lcnDD/9OeF4cw09KyGOB1rtjEVCGo/a43JOsvLtDgQIOvm21pEW12+2q+0g4jqP2OVCoc1jJDkcZjcXppHT1oLNrZTV5RZRwNk19FjydK7fZxRsLFCrpA5GteUrO4tHipIvNJmxfoYwlrPB9H+Jtvic6MfKC2An6xb7fCF83EFlO7VGWySieARG2baIqykyXHKsdHbfcJ8KXOHR4WrjPG0N2GRG2jb5sy3RiNEFuuU2EHZqAZ3rXw+RBncVpRQiBzHS7lyPyCvrE4sWdOEhAYO5HnONmoerRiYMO2BtVk8yZEYc1YO9g0JBpcTgA9tYGuCnL05zYA/aeOy2ZFmsgMJPBKTGxYrzaZsReAzIzS2pye1RZmeTPNKLEXgI8M32crC/6rajysdhDsKVFMCA4qjgcir0JRIEShBRF22gPKxwKzUDNT4vghdswfeZJ+boR0oszan6wHIuGPNH326H1wOQwEGcTX2SBmnBxVROc3QFphGbU44KaiR4m97p3e9KIcz0uUALa7JJq410KROzmw9yB0EQykVUi4ntOAq0r0roabk32nTg3ow8N2HqPvOiLUVyHpBOb7gFUmAo+rJpEmESdWCv9Y6Gik5+SAXmd6i7xUb5fdivOg8cCcBDlyk2yNspjSPrqkiSXTsDRc/kD0fXwye1A2Q0bQc7dCIl+LOHMjer3+GQecfWtWKsTPzMLZTMvNlO/Cig+VH1aaDM/JDjZItRZoUHx7b+SYUr66EZJprH465eMM0wo6Ws0fTQJmgZ76v9iVATOkdSQKQAAAABJRU5ErkJggg==";

/**
 * Formatter which is used for translating.
 * When it was loaded as a module, 'formatMessage' will be replaced which is used in the runtime.
 * @type {Function}
 */
let formatMessage = require("format-message");

/**
 * URL to get this extension as a module.
 * When it was loaded as a module, 'extensionURL' will be replaced a URL which is retrieved from.
 * @type {string}
 */

const Message = {
  poseDetection_Name: {
    en: "Pose Detection",
    hi: "पोज़ डिटेक्शन",
  },
  startPoseDetection: {
    en: "Start pose detection",
    hi: "स्टार्ट पोज़ डिटेक्शन",
  },
  stopPoseDetection: {
    en: "Stop pose detection",
    hi: "स्टॉप पोज़ डिटेक्शन",
  },
  clearPoseDetection: {
    en: "Clear pose points",
    hi: "Clear पोज़ पॉइंट्स",
  },
  x: {
    en: " x",
    hi: " x",
  },
  y: {
    en: " y",
    hi: " y",
  },
  peopleCount: {
    en: "people count",
    hi: "लोगों की संख्या",
  },
  nose: {
    en: "nose",
    hi: "नाक",
  },
  leftEye: {
    en: "left eye",
    hi: "बाईं आँख",
  },
  rightEye: {
    en: "right eye",
    hi: "दाईं आँख",
  },
  leftEar: {
    en: "left ear",
    hi: "बायां कान",
  },
  rightEar: {
    en: "right ear",
    hi: "दायां कान",
  },
  leftShoulder: {
    en: "left shoulder",
    hi: "बायां कंधा",
  },
  rightShoulder: {
    en: "right shoulder",
    hi: "दायां कंधा",
  },
  leftElbow: {
    en: "left elbow",
    hi: "बायां कुहनी",
  },
  rightElbow: {
    en: "right elbow",
    hi: "दायां कुहनी",
  },
  leftWrist: {
    en: "left wrist",
    hi: "बाईं कलाई",
  },
  rightWrist: {
    en: "right wrist",
    hi: "दाईं कलाई",
  },
  leftHip: {
    en: "left hip",
    hi: "बायां कूल्हा",
  },
  rightHip: {
    en: "right hip",
    hi: "दायां कूल्हा",
  },
  leftKnee: {
    en: "left knee",
    hi: "बायां घुटना",
  },
  rightKnee: {
    en: "right knee",
    hi: "दायां घुटना",
  },
  leftAnkle: {
    en: "left ankle",
    hi: "बाईं टखने",
  },
  rightAnkle: {
    en: "right ankle",
    hi: "दाईं टखने",
  },
  getX: {
    en: "[PART] x of person no. [PERSON_NUMBER]",
    hi: "व्यक्ति संख्या [PERSON_NUMBER] का [PART] x",
  },
  getY: {
    en: "[PART] y of person no. [PERSON_NUMBER]",
    hi: "व्यक्ति संख्या [PERSON_NUMBER] का [PART] y",
  },
  videoToggle: {
    en: "turn video [VIDEO_STATE]",
    hi: "वीडियो [VIDEO_STATE] करें",
  },
  on: {
    en: "on",
    hi: "चालू",
  },
  off: {
    en: "off",
    hi: "बंद",
  },
  video_on_flipped: {
    en: "on flipped",
    hi: "फ्लिप पर",
  },
};
const AvailableLocales = ["en", "hi"];

class Scratch3Posenet2ScratchBlocks {
  /**
   * @return {string} - the name of this extension.
   */
  get EXTENSION_NAME() {
    return "PoseNet2Scratch";
  }

  /**
   * @return {string} - the ID of this extension.
   */
  get EXTENSION_ID() {
    return "posenet2scratch";
  }

  /**
   * URL to get this extension.
   * @type {string}
   */
  static get extensionURL() {
    return extensionURL;
  }

  /**
   * Set URL to get this extension.
   * extensionURL will be reset when the module is loaded from the web.
   * @param {string} url - URL
   */
  static set extensionURL(url) {
    extensionURL = url;
  }

  get PERSON_NUMBERS_MENU() {
    return [
      {
        text: "1",
        value: "1",
      },
      {
        text: "2",
        value: "2",
      },
      {
        text: "3",
        value: "3",
      },
      {
        text: "4",
        value: "4",
      },
      {
        text: "5",
        value: "5",
      },
      {
        text: "6",
        value: "6",
      },
      {
        text: "7",
        value: "7",
      },
      {
        text: "8",
        value: "8",
      },
      {
        text: "9",
        value: "9",
      },
      {
        text: "10",
        value: "10",
      },
    ];
  }

  get PARTS_MENU() {
    return [
      {
        text: Message.nose[this.locale],
        value: "0",
      },
      {
        text: Message.leftEye[this.locale],
        value: "1",
      },
      {
        text: Message.rightEye[this.locale],
        value: "2",
      },
      {
        text: Message.leftEar[this.locale],
        value: "3",
      },
      {
        text: Message.rightEar[this.locale],
        value: "4",
      },
      {
        text: Message.leftShoulder[this.locale],
        value: "5",
      },
      {
        text: Message.rightShoulder[this.locale],
        value: "6",
      },
      {
        text: Message.leftElbow[this.locale],
        value: "7",
      },
      {
        text: Message.rightElbow[this.locale],
        value: "8",
      },
      {
        text: Message.leftWrist[this.locale],
        value: "9",
      },
      {
        text: Message.rightWrist[this.locale],
        value: "10",
      },
      {
        text: Message.leftHip[this.locale],
        value: "11",
      },
      {
        text: Message.rightHip[this.locale],
        value: "12",
      },
      {
        text: Message.leftKnee[this.locale],
        value: "13",
      },
      {
        text: Message.rightKnee[this.locale],
        value: "14",
      },
      {
        text: Message.leftAnkle[this.locale],
        value: "15",
      },
      {
        text: Message.rightAnkle[this.locale],
        value: "16",
      },
    ];
  }

  get VIDEO_MENU() {
    return [
      {
        text: Message.off[this.locale],
        value: "off",
      },
      {
        text: Message.on[this.locale],
        value: "on",
      },
      {
        text: Message.video_on_flipped[this.locale],
        value: "on-flipped",
      },
    ];
  }

  constructor(runtime) {
    this.runtime = runtime;
    if (runtime.formatMessage) {
      // Replace 'formatMessage' to a formatter which is used in the runtime.
      formatMessage = runtime.formatMessage;
    }

    this.poses = [];
    this.keypoints = [];
    this.videoEnabled = false;
    this.locale = this.setLocale();

    this._detectionActive = false;

    this._penSkinId = this.runtime.renderer.createPenSkin();
    this._penDrawableId = this.runtime.renderer.createDrawable(
      StageLayering.SPRITE_LAYER
    );
    this.runtime.renderer.updateDrawableProperties(this._penDrawableId, {
      skinId: this._penSkinId,
    });

    // Enable video and load PoseNet model in constructor
    this.videoEnabled = false; // detection gating flag
    this.showAlert("Initializing camera and loading Body Pose Model...");
    this.runtime.ioDevices.video.enableVideo().then(() => {
      this.video = this.runtime.ioDevices.video.provider.video;
      this.video.width = 480;
      this.video.height = 360;
      this.video.autoplay = true;

      try {
        console.log('Loading PoseNet model...');
        // this.poseNet = ml5.poseNet(this.video, { maxPoseDetections: 10 }, () => {
        //   console.log("PoseNet model loaded");
        //   this.closeAlert();
        // });

        (async () => {
              try {
                  // WebGPU skip karo — webgl use karo
                  await window.tf.setBackend('webgl');
                  await window.tf.ready();
                  
                  const detector = await poseDetection.createDetector(
                      poseDetection.SupportedModels.PoseNet,
                      { 
                          maxPoses: 10,
                          // WebGL backend explicitly
                          modelType: 'MobileNetV1'
                      }
                  );
                  console.log("PoseNet model loaded");
                  this.closeAlert();

                  const detect = async () => {
                      if (!this._detectionActive) {
                          setTimeout(detect, 100);
                          return;
                      }
                      try {
                          const poses = await detector.estimatePoses(this.video);
                          if (poses.length > 0) {
                              this.poses = poses.map(pose => ({
                                  pose: {
                                      keypoints: pose.keypoints.map(kp => ({
                                          position: { x: kp.x, y: kp.y },
                                          score: kp.score,
                                          part: kp.name
                                      }))
                                  }
                              }));
                              this.keypoints = this.poses[0].pose.keypoints;
                              if (this.videoEnabled) {
                                  this.runtime.renderer.penClear(this._penSkinId);
                                  this.keypoints.forEach((keypoint) => {
                                      if (keypoint.score > 0.5) {
                                          const x = 1 * (240 - keypoint.position.x);
                                          const y = 180 - keypoint.position.y;
                                          this.runtime.renderer.penPoint(
                                              this._penSkinId,
                                              { color: [120, 237, 57], diameter: 10 },
                                              x, y
                                          );
                                      }
                                  });
                              }
                          } else {
                              this.poses = [];
                              this.keypoints = [];
                          }
                      } catch(e) {
                          console.warn('Detection error', e);
                      }
                      setTimeout(detect, 100);
                  };
                  detect();
              } catch(e) {
                  console.warn('PoseNet initialization failed', e);
                  this.closeAlert();
              }
          })();
      //   this.poseNet.on("pose", (poses) => {
      //   if (poses.length > 0) {
      //     // Always keep latest poses; draw only when enabled
      //     this.poses = poses;
      //     this.keypoints = poses[0].pose.keypoints;
      //     if (this.videoEnabled) {
      //       this.runtime.renderer.penClear(this._penSkinId);
      //       this.keypoints.forEach((keypoint) => {
      //         if (keypoint.score > 0.5) {
      //           const x = 1 * (240 - keypoint.position.x);
      //           const y = 180 - keypoint.position.y;
      //           this.runtime.renderer.penPoint(
      //             this._penSkinId,
      //             { color: [120, 237, 57], diameter: 10 },
      //             x,
      //             y
      //           );
      //         }
      //       });
      //     }
      //   } else {
      //     this.poses = [];
      //     this.keypoints = [];
      //   }
      // });
      } catch (e) {
        console.warn('PoseNet initialization failed', e);
        this.closeAlert();
      }
    });
  }

  getInfo() {
    this.locale = this.setLocale();

    return [
      {
        id: "posenet2scratch",
        name: Message.poseDetection_Name[this.locale],
        blockIconURI: blockIconURI,
        color1: "#4CB0C7",
        color2: "#7E792D",
        blocks: [
          {
            opcode: "getPeopleCount",
            blockType: BlockType.REPORTER,
            text: Message.peopleCount[this.locale],
          },
          {
            opcode: "partSpeed",
            blockType: BlockType.REPORTER,
            text: "speed of [PART] [AXIS] of person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
              PART: {
                type: ArgumentType.STRING,
                menu: "parts",
                defaultValue: "0",
              },
              AXIS: {
                type: ArgumentType.STRING,
                menu: "axisMenu",
                defaultValue: "x",
              },
            },
          },
          {
            opcode: "startPoseDetection",
            blockType: BlockType.COMMAND,
            text: Message.startPoseDetection[this.locale],
          },
          {
            opcode: "stopPoseDetection",
            blockType: BlockType.COMMAND,
            text: Message.stopPoseDetection[this.locale],
          },
          {
            opcode: "clearPoseDetection",
            blockType: BlockType.COMMAND,
            text: Message.clearPoseDetection[this.locale],
          },
          {
            opcode: "getPartAxis",
            blockType: BlockType.REPORTER,
            text: "[PART] [AXIS] of person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
              PART: {
                type: ArgumentType.STRING,
                menu: "parts",
                defaultValue: "0",
              },
              AXIS: {
                type: ArgumentType.STRING,
                menu: "axisMenu",
                defaultValue: "x",
              },
            },
          },
          {
            opcode: "distanceBetweenParts",
            blockType: BlockType.REPORTER,
            text: "distance between [PART_A] and [PART_B] of person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
              PART_A: {
                type: ArgumentType.STRING,
                menu: "parts",
                defaultValue: "9",
              },
              PART_B: {
                type: ArgumentType.STRING,
                menu: "parts",
                defaultValue: "10",
              },
            },
          },
          {
            opcode: "angleAtJoint",
            blockType: BlockType.REPORTER,
            text: "angle at [JOINT] of person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
              JOINT: {
                type: ArgumentType.STRING,
                menu: "joints",
                defaultValue: "elbow_left",
              },
            },
          },
          {
            opcode: "isHandsUp",
            blockType: BlockType.BOOLEAN,
            text: "hands up? person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "isTPose",
            blockType: BlockType.BOOLEAN,
            text: "T-pose? person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "leanDirection",
            blockType: BlockType.REPORTER,
            text: "lean direction of person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "torsoAngle",
            blockType: BlockType.REPORTER,
            text: "torso angle of person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "facingDirection",
            blockType: BlockType.REPORTER,
            text: "facing of person [PERSON_NUMBER]",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "isPartInsideRect",
            blockType: BlockType.BOOLEAN,
            text: "[PART] of person [PERSON_NUMBER] inside rect x[X] y[Y] w[W] h[H]?",
            arguments: {
              PERSON_NUMBER: {
                type: ArgumentType.STRING,
                menu: "personNumbers",
                defaultValue: "1",
              },
              PART: {
                type: ArgumentType.STRING,
                menu: "parts",
                defaultValue: "0",
              },
              X: { type: ArgumentType.NUMBER, defaultValue: -50 },
              Y: { type: ArgumentType.NUMBER, defaultValue: -30 },
              W: { type: ArgumentType.NUMBER, defaultValue: 100 },
              H: { type: ArgumentType.NUMBER, defaultValue: 60 },
            },
          },
          {
            opcode: "getPeopleCount",
            blockType: BlockType.REPORTER,
            text: Message.peopleCount[this.locale],
          },
          {
            opcode: "videoToggle",
            blockType: BlockType.COMMAND,
            text: Message.videoToggle[this.locale],
            arguments: {
              VIDEO_STATE: {
                type: ArgumentType.STRING,
                menu: "videoMenu",
                defaultValue: "off",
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
          personNumbers: {
            acceptReporters: true,
            items: this.PERSON_NUMBERS_MENU,
          },
          parts: {
            acceptReporters: true,
            items: this.PARTS_MENU,
          },
          joints: {
            acceptReporters: true,
            items: [
              { text: "left elbow", value: "elbow_left" },
              { text: "right elbow", value: "elbow_right" },
              { text: "left knee", value: "knee_left" },
              { text: "right knee", value: "knee_right" },
              { text: "left shoulder", value: "shoulder_left" },
              { text: "right shoulder", value: "shoulder_right" },
              { text: "left hip", value: "hip_left" },
              { text: "right hip", value: "hip_right" },
            ],
          },
          axisMenu: {
            acceptReporters: false,
            items: [
              { text: "x", value: "x" },
              { text: "y", value: "y" },
            ],
          },
          videoMenu: {
            acceptReporters: false,
            items: this.VIDEO_MENU,
          },
        },
      },
    ];
  }

  startPoseDetection() {
    this.videoEnabled = true;
    this._detectionActive = true;  // ← YE ADD KARO
    console.log("Pose detection started");
}

stopPoseDetection() {
    this.videoEnabled = false;
    this._detectionActive = false;  // ← YE ADD KARO
    this.runtime.renderer.penClear(this._penSkinId);
    console.log("Pose detection stopped");
}

  getPartAxis(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const partIdx = parseInt(args.PART, 10);
    const axis = String(args.AXIS || "x").toLowerCase();
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return "";
    const kp = pose.pose.keypoints[partIdx];
    if (!kp) return "";
    const { x, y } = kp.position;
    if (axis === "x") {
      return this.runtime.ioDevices.video.mirror === false
        ? -1 * (240 - x)
        : 240 - x;
    }
    // y
    return 180 - y;
  }

  _partSpeedInit() {
    if (!this._velState) this._velState = { lastT: 0, parts: new Map() };
  }

  partSpeed(args) {
    this._partSpeedInit();
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const partIdx = parseInt(args.PART, 10);
    const axis = String(args.AXIS || "x").toLowerCase();

    const now = performance.now();
    const dtMs = now - (this._velState.lastT || now);
    this._velState.lastT = now;
    const dt = dtMs > 0 ? dtMs / 1000 : 0.016;

    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return "";
    const kp = pose.pose.keypoints[partIdx];
    if (!kp) return "";

    const toX = (x) =>
      this.runtime.ioDevices.video.mirror === false ? -1 * (240 - x) : 240 - x;
    const toY = (y) => 180 - y;
    const sx = toX(kp.position.x);
    const sy = toY(kp.position.y);

    const key = `${personIdx}:${partIdx}`;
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

  torsoAngle(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return "";
    const kp = pose.pose.keypoints;
    const L = kp[5] && kp[5].position;
    const R = kp[6] && kp[6].position;
    if (!L || !R) return "";
    const dy = R.y - L.y;
    const dx = R.x - L.x;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  facingDirection(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return "";
    const kp = pose.pose.keypoints;
    const nose = kp[0] && kp[0].position;
    const LS = kp[5] && kp[5].position;
    const RS = kp[6] && kp[6].position;
    if (!nose || !LS || !RS) return "";
    const mid = (LS.x + RS.x) / 2;
    const dx = nose.x - mid;
    if (Math.abs(dx) < 10) return "center";
    return dx < 0 ? "left" : "right";
  }

  isPartInsideRect(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const partIdx = parseInt(args.PART, 10);
    const X = Number(args.X),
      Y = Number(args.Y),
      W = Number(args.W),
      H = Number(args.H);

    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return false;
    const kp = pose.pose.keypoints[partIdx];
    if (!kp) return false;

    const toX = (x) =>
      this.runtime.ioDevices.video.mirror === false ? -1 * (240 - x) : 240 - x;
    const toY = (y) => 180 - y;
    const sx = toX(kp.position.x);
    const sy = toY(kp.position.y);

    const left = X;
    const right = X + W;
    const bottom = Y;
    const top = Y + H;

    return sx >= left && sx <= right && sy >= bottom && sy <= top;
  }

  distanceBetweenParts(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const aIdx = parseInt(args.PART_A, 10);
    const bIdx = parseInt(args.PART_B, 10);
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return "";
    const a = pose.pose.keypoints[aIdx] && pose.pose.keypoints[aIdx].position;
    const b = pose.pose.keypoints[bIdx] && pose.pose.keypoints[bIdx].position;
    if (!a || !b) return "";
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  angleAtJoint(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const joint = String(args.JOINT || "");
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return "";
    const kp = pose.pose.keypoints;
    const getPos = (idx) => (kp[idx] ? kp[idx].position : null);
    const J = {
      elbow_left: [5, 7, 9],
      elbow_right: [6, 8, 10],
      knee_left: [11, 13, 15],
      knee_right: [12, 14, 16],
      shoulder_left: [3, 5, 7],
      shoulder_right: [4, 6, 8],
      hip_left: [5, 11, 13],
      hip_right: [6, 12, 14],
    };
    const idxs = J[joint];
    if (!idxs) return "";
    const c = getPos(idxs[1]);
    const p1 = getPos(idxs[0]);
    const p2 = getPos(idxs[2]);
    if (!c || !p1 || !p2) return "";
    const v1x = p1.x - c.x;
    const v1y = p1.y - c.y;
    const v2x = p2.x - c.x;
    const v2y = p2.y - c.y;
    const dot = v1x * v2x + v1y * v2y;
    const m1 = Math.hypot(v1x, v1y);
    const m2 = Math.hypot(v2x, v2y);
    if (m1 === 0 || m2 === 0) return 0;
    const cos = Math.max(-1, Math.min(1, dot / (m1 * m2)));
    return (Math.acos(cos) * 180) / Math.PI;
  }

  isHandsUp(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return false;
    const kp = pose.pose.keypoints;
    const LW = kp[9] && kp[9].position;
    const RW = kp[10] && kp[10].position;
    const LS = kp[5] && kp[5].position;
    const RS = kp[6] && kp[6].position;
    if (!LW || !RW || !LS || !RS) return false;
    return LW.y < LS.y && RW.y < RS.y;
  }

  isTPose(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return false;
    const kp = pose.pose.keypoints;
    const LE = kp[7] && kp[7].position;
    const RE = kp[8] && kp[8].position;
    const LS = kp[5] && kp[5].position;
    const RS = kp[6] && kp[6].position;
    if (!LE || !RE || !LS || !RS) return false;
    const leftArmHoriz = Math.abs(LE.y - LS.y) < 20;
    const rightArmHoriz = Math.abs(RE.y - RS.y) < 20;
    const span = Math.abs((RE && RE.x) - (LE && LE.x));
    return leftArmHoriz && rightArmHoriz && span > 150;
  }

  leanDirection(args) {
    const personIdx = parseInt(args.PERSON_NUMBER, 10) - 1;
    const pose = this.poses[personIdx];
    if (!pose || !pose.pose || !pose.pose.keypoints) return "";
    const kp = pose.pose.keypoints;
    const L = kp[11] && kp[11].position;
    const R = kp[12] && kp[12].position;
    const nose = kp[0] && kp[0].position;
    if (!L || !R || !nose) return "";
    const midHipX = (L.x + R.x) / 2;
    const dx = nose.x - midHipX;
    if (Math.abs(dx) < 10) return "none";
    return dx < 0 ? "left" : "right";
  }

  getX(args) {
    if (
      this.poses[parseInt(args.PERSON_NUMBER, 10) - 1] &&
      this.poses[parseInt(args.PERSON_NUMBER, 10) - 1].pose.keypoints[
        parseInt(args.PART, 10)
      ]
    ) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return (
          -1 *
          (240 -
            this.poses[parseInt(args.PERSON_NUMBER, 10) - 1].pose.keypoints[
              parseInt(args.PART, 10)
            ].position.x)
        );
      } else {
        return (
          240 -
          this.poses[parseInt(args.PERSON_NUMBER, 10) - 1].pose.keypoints[
            parseInt(args.PART, 10)
          ].position.x
        );
      }
    } else {
      return "";
    }
  }

  getY(args) {
    if (
      this.poses[parseInt(args.PERSON_NUMBER, 10) - 1] &&
      this.poses[parseInt(args.PERSON_NUMBER, 10) - 1].pose.keypoints[
        parseInt(args.PART, 10)
      ]
    ) {
      return (
        180 -
        this.poses[parseInt(args.PERSON_NUMBER, 10) - 1].pose.keypoints[
          parseInt(args.PART, 10)
        ].position.y
      );
    } else {
      return "";
    }
  }
  clearPoseDetection() {
    this.runtime.renderer.penClear(this._penSkinId);
  }

  getPeopleCount() {
    return this.poses.length;
  }

  getNoseX() {
    if (this.keypoints[0]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[0].position.x);
      } else {
        return 240 - this.keypoints[0].position.x;
      }
    } else {
      return "";
    }
  }

  getNoseY() {
    if (this.keypoints[0]) {
      return 180 - this.keypoints[0].position.y;
    } else {
      return "";
    }
  }

  getLeftEyeX() {
    if (this.keypoints[1]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[1].position.x);
      } else {
        return 240 - this.keypoints[1].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftEyeY() {
    if (this.keypoints[1]) {
      return 180 - this.keypoints[1].position.y;
    } else {
      return "";
    }
  }

  getRightEyeX() {
    if (this.keypoints[2]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[2].position.x);
      } else {
        return 240 - this.keypoints[2].position.x;
      }
    } else {
      return "";
    }
  }

  getRightEyeY() {
    if (this.keypoints[2]) {
      return 180 - this.keypoints[2].position.y;
    } else {
      return "";
    }
  }

  getLeftEarX() {
    if (this.keypoints[3]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[3].position.x);
      } else {
        return 240 - this.keypoints[3].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftEarY() {
    if (this.keypoints[3]) {
      return 180 - this.keypoints[3].position.y;
    } else {
      return "";
    }
  }

  getRightEarX() {
    if (this.keypoints[4]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[4].position.x);
      } else {
        return 240 - this.keypoints[4].position.x;
      }
    } else {
      return "";
    }
  }

  getRightEarY() {
    if (this.keypoints[4]) {
      return 180 - this.keypoints[4].position.y;
    } else {
      return "";
    }
  }

  getLeftShoulderX() {
    if (this.keypoints[5]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[5].position.x);
      } else {
        return 240 - this.keypoints[5].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftShoulderY() {
    if (this.keypoints[5]) {
      return 180 - this.keypoints[5].position.y;
    } else {
      return "";
    }
  }

  getRightShoulderX() {
    if (this.keypoints[6]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[6].position.x);
      } else {
        return 240 - this.keypoints[6].position.x;
      }
    } else {
      return "";
    }
  }

  getRightShoulderY() {
    if (this.keypoints[6]) {
      return 180 - this.keypoints[6].position.y;
    } else {
      return "";
    }
  }

  getLeftElbowX() {
    if (this.keypoints[7]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[7].position.x);
      } else {
        return 240 - this.keypoints[7].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftElbowY() {
    if (this.keypoints[7]) {
      return 180 - this.keypoints[7].position.y;
    } else {
      return "";
    }
  }

  getRightElbowX() {
    if (this.keypoints[8]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[8].position.x);
      } else {
        return 240 - this.keypoints[8].position.x;
      }
    } else {
      return "";
    }
  }

  getRightElbowY() {
    if (this.keypoints[8]) {
      return 180 - this.keypoints[8].position.y;
    } else {
      return "";
    }
  }

  getLeftWristX() {
    if (this.keypoints[9]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[9].position.x);
      } else {
        return 240 - this.keypoints[9].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftWristY() {
    if (this.keypoints[9]) {
      return 180 - this.keypoints[9].position.y;
    } else {
      return "";
    }
  }

  getRightWristX() {
    if (this.keypoints[10]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[10].position.x);
      } else {
        return 240 - this.keypoints[10].position.x;
      }
    } else {
      return "";
    }
  }

  getRightWristY() {
    if (this.keypoints[10]) {
      return 180 - this.keypoints[10].position.y;
    } else {
      return "";
    }
  }

  getLeftHipX() {
    if (this.keypoints[11]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[11].position.x);
      } else {
        return 240 - this.keypoints[11].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftHipY() {
    if (this.keypoints[11]) {
      return 180 - this.keypoints[11].position.y;
    } else {
      return "";
    }
  }

  getRightHipX() {
    if (this.keypoints[12]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[12].position.x);
      } else {
        return 240 - this.keypoints[12].position.x;
      }
    } else {
      return "";
    }
  }

  getRightHipY() {
    if (this.keypoints[12]) {
      return 180 - this.keypoints[12].position.y;
    } else {
      return "";
    }
  }

  getLeftKneeX() {
    if (this.keypoints[13]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[13].position.x);
      } else {
        return 240 - this.keypoints[13].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftKneeY() {
    if (this.keypoints[13]) {
      return 180 - this.keypoints[13].position.y;
    } else {
      return "";
    }
  }

  getRightKneeX() {
    if (this.keypoints[14]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[14].position.x);
      } else {
        return 240 - this.keypoints[14].position.x;
      }
    } else {
      return "";
    }
  }

  getRightKneeY() {
    if (this.keypoints[14]) {
      return 180 - this.keypoints[14].position.y;
    } else {
      return "";
    }
  }

  getLeftAnkleX() {
    if (this.keypoints[15]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[15].position.x);
      } else {
        return 240 - this.keypoints[15].position.x;
      }
    } else {
      return "";
    }
  }

  getLeftAnkleY() {
    if (this.keypoints[15]) {
      return 180 - this.keypoints[15].position.y;
    } else {
      return "";
    }
  }

  getRightAnkleX() {
    if (this.keypoints[16]) {
      if (this.runtime.ioDevices.video.mirror === false) {
        return -1 * (240 - this.keypoints[16].position.x);
      } else {
        return 240 - this.keypoints[16].position.x;
      }
    } else {
      return "";
    }
  }

  getRightAnkleY() {
    if (this.keypoints[16]) {
      return 180 - this.keypoints[16].position.y;
    } else {
      return "";
    }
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

  /**
   * A scratch command block handle that configures the video preview's
   * transparency from passed arguments.
   * @param {object} args - the block arguments
   * @param {number} args.TRANSPARENCY - the transparency to set the video
   *   preview to
   */
  setVideoTransparency(args) {
    const transparency = Cast.toNumber(args.TRANSPARENCY);
    this.globalVideoTransparency = transparency;
    this.runtime.ioDevices.video.setPreviewGhost(transparency);
  }

  setLocale() {
    let locale = formatMessage.setup().locale;
    if (AvailableLocales.includes(locale)) {
      return locale;
    } else {
      return "en";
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

exports.blockClass = Scratch3Posenet2ScratchBlocks;
module.exports = Scratch3Posenet2ScratchBlocks;
