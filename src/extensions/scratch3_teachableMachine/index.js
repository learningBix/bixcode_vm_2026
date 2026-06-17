const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const Cast = require("../../util/cast");
const formatMessage = require("format-message");

/**
 * Icon svg to be displayed in the blocks category menu, encoded as a data URI.
 * @type {string}
 */
// eslint-disable-next-line max-len
const blockIconURI =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAgVBMVEVHcEwwMmMwM2YwMmIwMmMwMmMxNm8wMmMyOno/Ze0wMmNAZu8wMmNAZu8wMmMwMmNAZu9AZu9AZu9AZu86U7tAZu8wMmMwMmNAZu9AZu9AZu9AZvBAZu8/ZewwMWIwMmNAZu8wMmNAZu8wMmNAZu8wMWEwMmMwMmMwMmNAZu8wMmP8Ue8lAAAAKXRSTlMAugcSHeML1gSZyvn2Sd9y8rfFQOpiw0PTc+vhizYZrBaXI16pGiWH6cCzHk8AAAHUSURBVEjHtZZte4IgFIbJysGQRMipqMuVbqP//wOnrJIX2fC6tudDfYj76rxwHg4AhrqKUUnL5gxCxRmWSmUeSJBa3kWrIOJcylmChCCN1JXFzgH4XuzMP6kNhHKbiD/2ySGN9EywgcgKRoZgeh2VXDQkfxzGGR0/jxtLnxNy3SwigrMJ2VtKFPKyHFiVC8zaYWfqTSGp3vgZETknnMea4Hhid0quydtWa7yeOmZZfXzWdJpObou0mEvfmhWedHzSpBAA9ZJnDiHRVpPb15auRnKXWArsV+SH9CGvWrYQmF3k4VHkDlGJWiSwjex8rexUsTLC89IKzHdhILo1r8yEhfiuJVHlFZnbShR5Ln8//coIcXuJfCNWqzlHWP6O3AcZq9wXiAXkpm+ErkFugdHAwN7Hr1Xpfyb7MX2iuiHYiiLDRnrkd5iu9yEHS7PDdA1dRNCrpmEYXj9mh4G8KeWqyz+pChqxuLgUD0uu/maQUazZReQ6zG1WMA52mPugNX1wYOCs/CJrtdIdXzSpQm0vusGCcy/Kpu19F0bZ+OZq2DiIWp6zMId5pEPqQIfxFzrg4XOeVwBNuc9rwCN+SJ5SuGpVAPaqYC0kfPXak//bchW2wn0BXKyu2pR4fFQAAAAASUVORK5CYII=";

/**
 * Icon svg to be displayed at the left edge of each extension block, encoded as a data URI.
 * @type {string}
 */
// eslint-disable-next-line max-len
const menuIconURI = blockIconURI;

/**
 * Class for the translate block in Scratch 3.0.
 * @constructor
 */
class Scratch3TeachableMachineBlocks {
  constructor(runtime) {
    this.runtime = runtime;
    this.getCategoryParam = [];
  }

  get EXTENSION_ID() {
    return "teachableMachine";
  }
  getRecognitionResult() {
    // let blockOnclick = this.runtime.trainMode.blockOnclick;
    // if (blockOnclick) {
    //   blockOnclick();
    // }
    let classificationList = this.runtime.trainMode.classificationList;
    if (classificationList == null) {
      return "";
    }
    let classification =
      classificationList[this.runtime.trainMode.predictionID];
    if (classification == null) {
      return "";
    }
    return classification.name;
  }

  getConfidenceValue(args) {
    // let blockOnclick = this.runtime.trainMode.blockOnclick;
    // if (blockOnclick) {
    //   blockOnclick();
    // }
    let id = Cast.toNumber(args.CATEGORY_PARAM);
    let classificationList = this.runtime.trainMode.classificationList;
    if (classificationList == null) {
      return "";
    }
    let classification = classificationList[id];
    if (classification == null) {
      return "";
    }
    return classification.confidence;
  }

  whichLabel(args) {
    // let blockOnclick = this.runtime.trainMode.blockOnclick;
    // if (blockOnclick) {
    //   blockOnclick();
    // }
    let id = Cast.toNumber(args.CATEGORY_PARAM);
    let predictionID = this.runtime.trainMode.predictionID;
    if (predictionID == null) {
      return false;
    }
    return predictionID == id;
  }

  trainOnclick() {
    console.log("train on click");
  }

  trainVideoOnclick() {}

  trainIPWebCamOnclick() {}

  /**
   * The key to load & store a target's translate state.
   * @return {string} The key.
   */
  static get STATE_KEY() {
    return "Scratch.teachableMachine";
  }

  _getCategoryParam() {
    let categoryParams = [];
    let classificationList = this.runtime.trainMode.classificationList;
    for (let i = 0; i < classificationList.length; i++) {
      let param = {};
      let classification = classificationList[i];
      param.text = classification.name;
      param.value = i + "";
      categoryParams.push(param);
    }
    return categoryParams;
  }

  /**
   * @returns {object} metadata for this extension and its blocks.
   */
  getInfo() {
    let isTrain = this.runtime.trainMode.isTrain;
    console.log("hello world of teachable machine", isTrain);
    this.getCategoryParam = this._getCategoryParam();

    let blocks = [
      {
        opcode: "trainOnclick",
        text: formatMessage({
          id: "teachableMachine.trainMode",
          default: "Open ML Environment",
          description: "techableMachine.trainmode.description",
        }),
        blockType: BlockType.BUTTON,
      },
    ];

    if (isTrain) {
      let trainBlock = [
        {
          opcode: "trainVideoOnclick",
          text: formatMessage({
            id: "teachableMachine.openRecognizeModal",
            default: "Open recognition window",
            description: "recognition window description",
          }),
          blockType: BlockType.BUTTON,
        },
        {
          opcode: "trainIPWebCamOnclick",
          text: formatMessage({
            id: "teachableMachine.openRecognizeModalIPWebCam",
            default: "Open recognition window with IP Webcam",
            description: "recognition window description for IP Webcam",
          }),
          blockType: BlockType.BUTTON, 
        },
        {
          opcode: "getRecognitionResult",
          text: formatMessage({
            id: "teachableMachine.getRecognitionResult",
            default: "Recognition result",
            description: "recognition result description",
          }),
          disableMonitor: true,
          blockType: BlockType.REPORTER,
        },
        {
          opcode: "getConfidenceValue",
          text: formatMessage({
            id: "teachableMachine.getConfidenceValue",
            default: "Confidence of [CATEGORY_PARAM]",
            description: "confidence description",
          }),
          arguments: {
            CATEGORY_PARAM: {
              type: ArgumentType.STRING,
              menu: "categoryParam",
              defaultValue: "0",
            },
          },
          blockType: BlockType.REPORTER,
        },
        {
          opcode: "whichLabel",
          text: formatMessage({
            id: "teachableMachine.whichLabel",
            default: "Recognition result is [CATEGORY_PARAM] ?",
            description: "recogination result description",
          }),
          arguments: {
            CATEGORY_PARAM: {
              type: ArgumentType.STRING,
              menu: "categoryParam",
              defaultValue: "0",
            },
          },
          blockType: BlockType.BOOLEAN,
        },
      ];
      blocks = blocks.concat(trainBlock);
    }
    return [
      {
        id: "teachableMachine",
        name: formatMessage({
          id: "teachableMachine.categoryName",
          default: "Machine Learning Model",
          description: "Machine Learning Model",
        }),
        // extensions: ['colours_machine'],
        menuIconURI: menuIconURI,
        blockIconURI: blockIconURI,
        color1: "#7BB32D",
        blocks: blocks,
        menus: {
          categoryParam: this.getCategoryParam,
        },
      },
    ];
  }
}
module.exports = Scratch3TeachableMachineBlocks;
