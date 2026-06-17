const formatMessage = require("format-message");

const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const ProgramModeType = require("../../extension-support/program-mode-type");

const CommonPeripheral = require("../common/common-peripheral");

/**
 * The list of USB device filters.
 * @readonly
 */
const PNPID_LIST = [
  // CH340
  "USB\\VID_1A86&PID_7523",
  // CP2102
  "USB\\VID_10C4&PID_EA60",
  // FTDI
  "USB\\VID_0403&PID_6001",
];

/**
 * Configuration of serialport
 * @readonly
 */
const SERIAL_CONFIG = {
  baudRate: 57600,
  dataBits: 8,
  stopBits: 1,
};

/**
 * Configuration of build and flash. Used by arduino-cli.
 * @readonly
 */
const DIVECE_OPT = {
  type: "arduino",
  fqbn: {
    darwin: "esp8266:esp8266:generic:baud=460800",
    linux: "esp8266:esp8266:generic:baud=460800",
    win32: "esp8266:esp8266:generic:baud=921600",
  },
};

const Pins = {
  GPIO0: "0",
  GPIO1: "1",
  GPIO2: "2",
  GPIO3: "3",
  GPIO4: "4",
  GPIO5: "5",
  GPIO6: "6",
  GPIO7: "7",
  GPIO8: "8",
  GPIO9: "9",
  GPIO10: "10",
  GPIO11: "11",
  GPIO12: "12",
  GPIO13: "13",
  GPIO14: "14",
  GPIO15: "15",
  GPIO16: "16",
  A0: "A0",
};

const Level = {
  High: "1",
  Low: "0",
};

const Buadrate = {
  B4800: "4800",
  B9600: "9600",
  B19200: "19200",
  B38400: "38400",
  B57600: "57600",
  B76800: "76800",
  B115200: "115200",
};

const Eol = {
  Warp: "warp",
  NoWarp: "noWarp",
};

const Mode = {
  Input: "INPUT",
  Output: "OUTPUT",
  InputPullup: "INPUT_PULLUP",
};

const InterrupMode = {
  Rising: "RISING",
  Falling: "FALLING",
  Change: "CHANGE",
};

const DataType = {
  Integer: "INTEGER",
  Decimal: "DECIMAL",
  String: "STRING",
};

/**
 * Manage communication with a Arduino Esp8266 peripheral over a OpenBlock Link client socket.
 */
class ArduinoEsp8266 extends CommonPeripheral {
  /**
   * Construct a Arduino communication object.
   * @param {Runtime} runtime - the OpenBlock runtime
   * @param {string} deviceId - the id of the extension
   * @param {string} originalDeviceId - the original id of the peripheral, like xxx_arduinoEsp8266
   */
  constructor(runtime, deviceId, originalDeviceId) {
    super(
      runtime,
      deviceId,
      originalDeviceId,
      PNPID_LIST,
      SERIAL_CONFIG,
      DIVECE_OPT
    );
  }
}

/**
 * OpenBlock blocks to interact with a Arduino Esp8266 peripheral.
 */
class OpenBlockArduinoEsp8266Device {
  /**
   * @return {string} - the ID of this extension.
   */
  get DEVICE_ID() {
    return "arduinoEsp8266";
  }

  /**
   * Construct a set of Arduino blocks.
   * @param {Runtime} runtime - the OpenBlock runtime.
   * @param {string} originalDeviceId - the original id of the peripheral, like xxx_arduinoEsp8266
   */
  constructor(runtime, originalDeviceId) {
    /**
     * The OpenBlock runtime.
     * @type {Runtime}
     */
    this.runtime = runtime;

    // Create a new Arduino esp8266 peripheral instance
    this._peripheral = new ArduinoEsp8266(
      this.runtime,
      this.DEVICE_ID,
      originalDeviceId
    );
  }

  /**
   * @returns {Array.<object>} metadata for this extension and its blocks.
   */
  getInfo() {
    return [
      {
        id: "pin",
        name: formatMessage({
          id: "arduinoEsp8266.category.pins",
          default: "Pins",
          description: "The name of the arduino Esp8266 device pin category",
        }),
        color1: "#4C97FF",
        color2: "#3373CC",
        color3: "#3373CC",

        blocks: [
          {
            opcode: "setPinMode",
            text: formatMessage({
              id: "arduinoEsp8266.pins.setPinMode",
              default: "set pin [PIN] mode [MODE]",
              description: "arduinoEsp8266 set pin mode",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: this.DEFAULT_DIGITAL_PIN,
              },
              MODE: {
                type: ArgumentType.STRING,
                menu: "mode",
                defaultValue: Mode.Input,
              },
            },
          },
        ],
        menus: {
          pins: {
            items: this.PINS_MENU,
          },
        },
      },
    ];
  }

  /**
   * Set pin mode.
   * @param {object} args - the block's arguments.
   * @return {Promise} - a Promise that resolves after the set pin mode is done.
   */
  setPinMode(args) {
    this._peripheral.setPinMode(args.PIN, args.MODE);
    return Promise.resolve();
  }

  /**
   * Set pin digital out level.
   * @param {object} args - the block's arguments.
   * @return {Promise} - a Promise that resolves after the set pin digital out level is done.
   */
}

module.exports = OpenBlockArduinoEsp8266Device;
