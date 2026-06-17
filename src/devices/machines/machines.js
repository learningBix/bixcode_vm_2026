const formatMessage = require("format-message");

const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const ProgramModeType = require("../../extension-support/program-mode-type");

const ArduinoPeripheral = require("../common/arduino-peripheral");

const icon =
  "data:image/png;base64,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";

const led_svg =
  "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KDTwhLS0gVXBsb2FkZWQgdG86IFNWRyBSZXBvLCB3d3cuc3ZncmVwby5jb20sIEdlbmVyYXRvcjogU1ZHIFJlcG8gTWl4ZXIgVG9vbHMgLS0+Cjxzdmcgd2lkdGg9IjgwMHB4IiBoZWlnaHQ9IjgwMHB4IiB2aWV3Qm94PSIwIDAgNzIgNzIiIGlkPSJlbW9qaSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZyBpZD0iY29sb3IiPgogICAgPHBhdGggZmlsbD0iIzkyZDNmNSIgc3Ryb2tlPSJub25lIiBkPSJNMzEuMzg4MiwyNi43MTc3YzAsMCw5LjIzNjctMS44MTg4LDguNDIyMS05LjE5NjRjLTEuMzUzOC0xMi4yNjEtMS40Njc4LTEwLjQyMzctMS40Njc4LTEwLjQyMzcgbC01LjUyOTMsMS4wMTA0QzMyLjgxMzMsOC4xMDgxLDM1Ljk5OTgsMjEuNzAxOCwzMS4zODgyLDI2LjcxNzd6Ii8+CiAgICA8cGF0aCBmaWxsPSIjOTJkM2Y1IiBzdHJva2U9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9IjIiIGQ9Ik0zNC41NDE3LDcuMDM1OWMtOC4xNDYyLDAtMTQuNzUsNy40OTYtMTQuNzUsMTYuNzQyN3YxNi4zODhoMjkuNSIvPgogICAgPHJlY3QgeD0iMjYuODMzMyIgeT0iNDQuNSIgd2lkdGg9IjQiIGhlaWdodD0iMjIuMDk1IiBmaWxsPSIjZDBjZmNlIiBzdHJva2U9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9IjIiLz4KICAgIDxyZWN0IHg9IjQxLjMzMzMiIHk9IjQ0LjUiIHdpZHRoPSI0IiBoZWlnaHQ9IjE2LjQ3OTIiIGZpbGw9IiNkMGNmY2UiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPHBhdGggZmlsbD0iIzYxYjJlNCIgc3Ryb2tlPSJub25lIiBkPSJNMzQuNTQxNyw3LjU2MjVjMCwwLDE1LjMyMzIsMC41NDk1LDE1LjkwNDcsMTMuODc1YzAuOTY2NCwyMi4xNDU4LDAuMDY2NSwxOC45MTkxLDAuMDY2NSwxOC45MTkxIGwtOS4zMjU0LTAuMTlDNDEuMTg3NSw0MC4xNjY3LDQyLjYyNDcsMTUuMTI1LDM0LjU0MTcsNy41NjI1eiIvPgogICAgPHJlY3QgeD0iNDMuMzMzMyIgeT0iNDAuNzkxNyIgd2lkdGg9IjExLjgzMzMiIGhlaWdodD0iMy4wODMzIiBmaWxsPSIjNjFiMmU0IiBzdHJva2U9Im5vbmUiLz4KICAgIDxyZWN0IHg9IjE2LjMzNTMiIHk9IjQwLjc5MTciIHdpZHRoPSIyNi45OTgiIGhlaWdodD0iMy4wODMzIiBmaWxsPSIjOTJkM2Y1IiBzdHJva2U9Im5vbmUiLz4KICA8L2c+CiAgPGcgaWQ9ImhhaXIiLz4KICA8ZyBpZD0ic2tpbiIvPgogIDxnIGlkPSJza2luLXNoYWRvdyIvPgogIDxnIGlkPSJsaW5lIj4KICAgIDxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS13aWR0aD0iMiIgZD0iTTM0LjU0MTcsNy4wMzU5Yy04LjE0NjIsMC0xNC43NSw3LjQ5Ni0xNC43NSwxNi43NDI3djE2LjM4OGgyOS41Ii8+CiAgICA8cmVjdCB4PSIyNi44MzMzIiB5PSI0NC41IiB3aWR0aD0iNCIgaGVpZ2h0PSIyMi4wOTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPHJlY3QgeD0iNDEuMzMzMyIgeT0iNDQuNSIgd2lkdGg9IjQiIGhlaWdodD0iMTYuNDc5MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICA8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9IjIiIGQ9Ik0yNS44MTI1LDE5LjA2MjUiLz4KICAgIDxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS13aWR0aD0iMiIgZD0iTTM1LjI0OTcsNy4wMzU5YzguMTQ2MiwwLDE0Ljc1LDcuNDk2LDE0Ljc1LDE2Ljc0Mjd2Ny4zODgiLz4KICAgIDxwb2x5Z29uIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS13aWR0aD0iMiIgcG9pbnRzPSIxNiw0NC41IDQ1LjUzMDksNDQuNSA0NS45MDYzLDQ0LjUgNTYsNDQuNSA1Niw0MC4xNjY3IDQ1LjkwNjMsNDAuMTY2NyA0NS40OTk5LDQwLjE2NjcgMTYsNDAuMTY2NyIvPgogIDwvZz4KPC9zdmc+";
/**
 * The list of USB device filters.
 * @readonly
 */
const PNPID_LIST = [
  // https://github.com/arduino/Arduino/blob/1.8.0/hardware/arduino/avr/boards.txt#L51-L58
  "USB\\VID_2341&PID_0043",
  "USB\\VID_2341&PID_0001",
  "USB\\VID_2A03&PID_0043",
  "USB\\VID_2341&PID_0243",
  // For chinese clones that use CH340
  "USB\\VID_1A86&PID_7523",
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
 * Configuration for arduino-cli.
 * @readonly
 */
const DIVECE_OPT = {
  type: "arduino",
  fqbn: "arduino:avr:uno",
  firmware: "arduinoUno.standardFirmata.ino.hex",
  device_name: "modular"
};

const Pins = {
  D0: "0",
  D1: "1",
  D2: "2",
  D3: "3",
  D4: "4",
  D5: "5",
  D6: "6",
  D7: "7",
  D8: "8",
  D9: "9",
  D10: "10",
  D11: "11",
  D12: "12",
  D13: "13",
  A0: "A0",
  A1: "A1",
  A2: "A2",
  A3: "A3",
  A4: "A4",
  A5: "A5",
};

const RGB_Ports = {
  Port1: "1",
  prot2: "2",
  port3: "3",
  port4: "4",
};
const RGB_Type = {
  Common_Cathode: "CC",
  Common_Anode: "CA",
};

const RGB_Colors = {
  Red: "Red",
  Green: "Green",
  Blue: "Blue",
};

const Board_led = {
  D0: "0",
  D1: "1",
  D2: "2",
  D4: "3",
  D7: "4",
  D8: "5",
};

const Level = {
  High: "HIGH",
  Low: "LOW",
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
const Direction = {
  clk: "Clockwise",
  aclk: "AntiClockwise",
};
const Eol = {
  Warp: "warp",
  NoWarp: "noWarp",
};

const boardLed_Level = {
  setOn: "setOn",
  setOff: "setOff",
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
  Low: "LOW",
};

const DataType = {
  Integer: "INTEGER",
  Decimal: "DECIMAL",
  String: "STRING",
};

const Bot_MOVE = {
  FWD: "Forward",
  BWD: "Backward",
  LFT_AXL: "LeftAxial",
  RGT_AXL: "RightAxial",
  LFT_CRV: "LeftCurve",
  RGT_CRV: "RightCurve",
};

const Proximity = {
  One: "One",
  Two: "Two",
};

const servo_num = {
  one: "One",
  two: "Two",
  three: "Three",
  four: "Four",
};

/**
 * Manage communication with a Arduino Uno peripheral over a OpenBlock Link client socket.
 */
class ArduinoUno extends ArduinoPeripheral {
  /**
   * Construct a Arduino communication object.
   * @param {Runtime} runtime - the OpenBlock runtime
   * @param {string} deviceId - the id of the extension
   * @param {string} originalDeviceId - the original id of the peripheral, like xxx_arduinoUno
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
 * OpenBlock blocks to interact with a Arduino Uno peripheral.
 */
class OpenBlockModularDevice {
  /**
   * @return {string} - the ID of this extension.
   */
  get DEVICE_ID() {
    return "modular";
  }

  get PINS_MENU() {
    return [
      {
        text: "0",
        value: Pins.D0,
      },
      {
        text: "1",
        value: Pins.D1,
      },
      {
        text: "2",
        value: Pins.D2,
      },
      {
        text: "3",
        value: Pins.D3,
      },
      {
        text: "4",
        value: Pins.D4,
      },
      {
        text: "5",
        value: Pins.D5,
      },
      {
        text: "6",
        value: Pins.D6,
      },
      {
        text: "7",
        value: Pins.D7,
      },
      {
        text: "8",
        value: Pins.D8,
      },
      {
        text: "9",
        value: Pins.D9,
      },
      {
        text: "10",
        value: Pins.D10,
      },
      {
        text: "11",
        value: Pins.D11,
      },
      {
        text: "12",
        value: Pins.D12,
      },
      {
        text: "13",
        value: Pins.D13,
      },
      {
        text: "A0",
        value: Pins.A0,
      },
      {
        text: "A1",
        value: Pins.A1,
      },
      {
        text: "A2",
        value: Pins.A2,
      },
      {
        text: "A3",
        value: Pins.A3,
      },
      {
        text: "A4",
        value: Pins.A4,
      },
      {
        text: "A5",
        value: Pins.A5,
      },
    ];
  }

  get BOARD_MENU() {
    return [
      {
        text: "0",
        value: Board_led.D0,
      },
      {
        text: "1",
        value: Board_led.D1,
      },
      {
        text: "2",
        value: Board_led.D2,
      },
      {
        text: "3",
        value: Board_led.D4,
      },
      {
        text: "4",
        value: Board_led.D7,
      },
      {
        text: "5",
        value: Board_led.D8,
      },
    ];
  }
  get MODE_MENU() {
    return [
      {
        text: formatMessage({
          id: "arduinoUno.modeMenu.input",
          default: "input",
          description: "label for input pin mode",
        }),
        value: Mode.Input,
      },
      {
        text: formatMessage({
          id: "arduinoUno.modeMenu.output",
          default: "output",
          description: "label for output pin mode",
        }),
        value: Mode.Output,
      },
      {
        text: formatMessage({
          id: "arduinoUno.modeMenu.inputPullup",
          default: "input-pullup",
          description: "label for input-pullup pin mode",
        }),
        value: Mode.InputPullup,
      },
    ];
  }
  get RGB_Ports_MENU() {
    return [
      {
        text: "1",
        value: RGB_Ports.Port1,
      },
      {
        text: "3",
        value: RGB_Ports.Port3,
      },
      {
        text: "4",
        value: RGB_Ports.Port4,
      },
    ];
  }
  get Direction_MENU() {
    return [
      {
        text: "Clockwise",
        value: Direction.clk,
      },
      {
        text: "AntiClockwise",
        value: Direction.aclk,
      },
    ];
  }
  get Motor_Ports_MENU() {
    return [
      {
        text: "3",
        value: RGB_Ports.Port3,
      },
      {
        text: "4",
        value: RGB_Ports.Port4,
      },
    ];
  }
  get Proximity_Port_MENU() {
    return [
      {
        text: "1",
        value: RGB_Ports.Port1,
      },
      {
        text: "2",
        value: RGB_Ports.Port2,
      },
    ];
  }
  get Proximity_MENU() {
    return [
      {
        text: "One",
        value: Proximity.One,
      },
      {
        text: "Two",
        value: Proximity.Two,
      },
    ];
  }

  get servo_num_MENU() {
    return [
      {
        text: "One",
        value: servo_num.one,
      },
      {
        text: "Two",
        value: servo_num.two,
      },
      {
        text: "Three",
        value: servo_num.three,
      },
      {
        text: "Four",
        value: servo_num.four,
      },
    ];
  }

  get RGB_Type_MENU() {
    return [
      {
        text: "CC",
        value: RGB_Type.Common_Cathode,
      },
      {
        text: "CA",
        value: RGB_Type.Common_Anode,
      },
    ];
  }
  get RGB_Colors_MENU() {
    return [
      {
        text: "Red",
        value: RGB_Colors.Red,
      },
      {
        text: "Green",
        value: RGB_Colors.Green,
      },
      {
        text: "Blue",
        value: RGB_Colors.Blue,
      },
    ];
  }

  get Bot_MOVE_MENU() {
    return [
      {
        text: "Forward",
        value: Bot_MOVE.FWD,
      },
      {
        text: "Backward",
        value: Bot_MOVE.BWD,
      },
      {
        text: "LeftAxial",
        value: Bot_MOVE.LFT_AXL,
      },
      {
        text: "RightAxial",
        value: Bot_MOVE.RGT_AXL,
      },
      {
        text: "LeftCurve",
        value: Bot_MOVE.LFT_CRV,
      },
      {
        text: "RightCurve",
        value: Bot_MOVE.RGT_CRV,
      },
    ];
  }

  get BOARDLED_LEVEL_MENU() {
    return [
      {
        text: formatMessage({
          id: "arduinoUno.boardLedLevel.setOff",
          default: "setOff",
          description: "label for led setOff",
        }),
        value: boardLed_Level.setOff,
      },
      {
        text: formatMessage({
          id: "arduinoUno.boardLedLevel.setOn",
          default: "setOn",
          description: "label for led setOn",
        }),
        value: boardLed_Level.setOn,
      },
    ];
  }

  get ANALOG_PINS_MENU() {
    return [
      {
        text: "A0",
        value: Pins.A0,
      },
      {
        text: "A1",
        value: Pins.A1,
      },
      {
        text: "A2",
        value: Pins.A2,
      },
      {
        text: "A3",
        value: Pins.A3,
      },
      {
        text: "A4",
        value: Pins.A4,
      },
      {
        text: "A5",
        value: Pins.A5,
      },
    ];
  }
  get LEVEL_MENU() {
    return [
      {
        text: formatMessage({
          id: "arduinoUno.levelMenu.high",
          default: "high",
          description: "label for high level",
        }),
        value: Level.High,
      },
      {
        text: formatMessage({
          id: "arduinoUno.levelMenu.low",
          default: "low",
          description: "label for low level",
        }),
        value: Level.Low,
      },
    ];
  }
  get PWM_PINS_MENU() {
    return [
      {
        text: "3",
        value: Pins.D3,
      },
      {
        text: "5",
        value: Pins.D5,
      },
      {
        text: "6",
        value: Pins.D6,
      },
      {
        text: "9",
        value: Pins.D9,
      },
      {
        text: "10",
        value: Pins.D10,
      },
      {
        text: "11",
        value: Pins.D11,
      },
    ];
  }

  get BAUDTATE_MENU() {
    return [
      {
        text: "4800",
        value: Buadrate.B4800,
      },
      {
        text: "9600",
        value: Buadrate.B9600,
      },
      {
        text: "19200",
        value: Buadrate.B19200,
      },
      {
        text: "38400",
        value: Buadrate.B38400,
      },
      {
        text: "57600",
        value: Buadrate.B57600,
      },
      {
        text: "76800",
        value: Buadrate.B76800,
      },
      {
        text: "115200",
        value: Buadrate.B115200,
      },
    ];
  }

  get EOL_MENU() {
    return [
      {
        text: formatMessage({
          id: "arduinoUno.eolMenu.warp",
          default: "warp",
          description: "label for warp print",
        }),
        value: Eol.Warp,
      },
      {
        text: formatMessage({
          id: "arduinoUno.eolMenu.noWarp",
          default: "no-warp",
          description: "label for no warp print",
        }),
        value: Eol.NoWarp,
      },
    ];
  }

  get DATA_TYPE_MENU() {
    return [
      {
        text: formatMessage({
          id: "arduinoUno.dataTypeMenu.integer",
          default: "integer",
          description: "label for integer",
        }),
        value: DataType.Integer,
      },
      {
        text: formatMessage({
          id: "arduinoUno.dataTypeMenu.decimal",
          default: "decimal",
          description: "label for decimal number",
        }),
        value: DataType.Decimal,
      },
      {
        text: formatMessage({
          id: "arduinoUno.dataTypeMenu.string",
          default: "string",
          description: "label for string",
        }),
        value: DataType.String,
      },
    ];
  }

  /**
   * Construct a set of Arduino blocks.
   * @param {Runtime} runtime - the OpenBlock runtime.
   * @param {string} originalDeviceId - the original id of the peripheral, like xxx_arduinoUno
   */
  constructor(runtime, originalDeviceId) {
    /**
     * The OpenBlock runtime.
     * @type {Runtime}
     */
    this.runtime = runtime;

    // Create a new Arduino uno peripheral instance
    this._peripheral = new ArduinoUno(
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
          id: "arduinoUno.category.Machine",
          default: "Machines 7 in 1",
          description: "The name of the Modular device block category",
        }),
        color1: "#4C97FF",
        color2: "#3373CC",
        color3: "#3373CC",
        blockIconURI: icon,

        blocks: [
          {
            opcode: "modularBegin",
            text: formatMessage({
              id: "arduinoUno.pins.modularBegin",
              default: "init modular.h",
              description: "Modular Begin",
            }),
          },
          {
            opcode: "setBoardLed",
            text: formatMessage({
              id: "arduinoUno.pins.set_Board_Led",
              default: "Set Board_LED [PIN] State [LEVEL]",
              description: "arduinoUno set Board_led",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "Board_led",
                defaultValue: Board_led.D0,
              },
              LEVEL: {
                type: ArgumentType.STRING,
                menu: "boardLed_Level",
                defaultValue: boardLed_Level.setOff,
              },
            },
          },

          {
            opcode: "setRGBLed",
            text: formatMessage({
              id: "arduinoUno.pins.set_RGB_Led",
              default: "[LED_IMAGE] RGB Begin with Port [PIN] & Type [MODE]",
              description: "arduinoUno set_RGB_Led",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              LED_IMAGE: {
                type: ArgumentType.IMAGE,
                dataURI: led_svg,
                alt: "LED_IMAGE",
                flipRTL: true,
              },
              PIN: {
                type: ArgumentType.STRING,
                menu: "RGB_Ports",
                defaultValue: RGB_Ports.Port1,
              },
              MODE: {
                type: ArgumentType.STRING,
                menu: "RGB_Type",
                defaultValue: RGB_Type.Common_Cathode,
              },
            },
          },
          {
            opcode: "setRGBLedOUT",
            text: formatMessage({
              id: "arduinoUno.pins.set_RGB_LedOUT",
              default: "Set RGB LED with Port [PIN] Color [MODE] Mode [LEVEL]",
              description: "arduinoUno set_RGB_Led",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "RGB_Ports",
                defaultValue: RGB_Ports.Port1,
              },
              MODE: {
                type: ArgumentType.STRING,
                menu: "RGB_Colors",
                defaultValue: RGB_Colors.Red,
              },
              LEVEL: {
                type: ArgumentType.STRING,
                menu: "level",
                defaultValue: Level.High,
              },
            },
          },
          // {
          //     opcode: 'setBuzzer',
          //     text: formatMessage({
          //         id: 'arduinoUno.pins.set_Buzzer',
          //         default: 'Set Buzzer with Port [PIN]',
          //         description: "arduinoUno set Buzzer"
          //     }),
          //     blockType: BlockType.COMMAND,
          //     arguments: {
          //         PIN: {
          //             type: ArgumentType.STRING,
          //             menu: 'RGB_Ports',
          //             defaultValue: RGB_Ports.Port1
          //         }
          //     }
          // },

          // {
          //     opcode: 'setBuzzerOUT',
          //     text: formatMessage({
          //         id: 'arduinoUno.pins.set_BuzzerOUT',
          //         default: 'Set Buzzer with Port [PIN] State [LEVEL] Frequency [OUT]',
          //         description: 'arduinoUno set_BuzzerOUT'
          //     }),
          //     blockType: BlockType.COMMAND,
          //     arguments: {
          //         PIN: {
          //             type: ArgumentType.STRING,
          //             menu: 'RGB_Ports',
          //             defaultValue: RGB_Ports.Port1
          //         },
          //         LEVEL: {
          //             type: ArgumentType.STRING,
          //             menu: 'level',
          //             defaultValue: Level.High
          //         },
          //         OUT: {
          //             type: ArgumentType.UINT10_NUMBER,
          //             defaultValue: '1'
          //         }
          //     }

          // },

          {
            opcode: "setBOTMotion",
            text: formatMessage({
              id: "arduinoUno.pins.setBOTMotion",
              default: "Set Bot With Port [PIN] Move [MODE] Speed[OUT]",
              description: "arduinoUno set Bot Move",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "Motor_Ports",
                defaultValue: RGB_Ports.port3,
              },
              MODE: {
                type: ArgumentType.STRING,
                menu: "Bot_MOVE",
                defaultValue: Bot_MOVE.FWD,
              },
              OUT: {
                type: ArgumentType.OTO100_NUMBER,
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "setsingleBOT",
            text: formatMessage({
              id: "arduinoUno.pins.setsingleBOT",
              default: "Set Motor [VAL] at Port [PIN]",
              description: "arduinoUno set Bot Move",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "RGB_Ports",
                defaultValue: RGB_Ports.Port1,
              },
              VAL: {
                type: ArgumentType.STRING,
                menu: "Proximity",
                defaultValue: Proximity.One,
              },
            },
          },
          {
            opcode: "setsingleBOTMotion",
            text: formatMessage({
              id: "arduinoUno.pins.setsingleBOTMotion",
              default: "Move Motor [VAL] [MDIR] at Port [PIN] with speed [SP]",
              description: "arduinoUno set Bot Move",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "RGB_Ports",
                defaultValue: RGB_Ports.Port1,
              },
              VAL: {
                type: ArgumentType.STRING,
                menu: "Proximity",
                defaultValue: Proximity.One,
              },
              MDIR: {
                type: ArgumentType.STRING,
                menu: "Direction",
                defaultValue: Direction.clk,
              },
              SP: {
                type: ArgumentType.OTO100_NUMBER,
                defaultValue: "0",
              },
            },
          },
          {
            opcode: "setBOTHalt",
            text: formatMessage({
              id: "arduinoUno.pins.setHalt",
              default: "Stop Bot [PIN]",
              description: "arduinoUno set Bot Begin",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "Motor_Ports",
                defaultValue: RGB_Ports.port3,
              },
            },
          },

          {
            opcode: "servoDriver",
            text: formatMessage({
              id: "arduinoUno.pins.servoDriver",
              default: "Set Servo [ONE] at Port [PIN] with Angle [OUT]",
              description: "arduinoUno set Servor",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              ONE: {
                type: ArgumentType.STRING,
                menu: "servo_num",
                defaultValue: servo_num.one,
              },
              PIN: {
                type: ArgumentType.STRING,
                menu: "RGB_Ports",
                defaultValue: RGB_Ports.Port1,
              },

              OUT: {
                type: ArgumentType.HALF_ANGLE,
                defaultValue: "90",
              },
            },
          },

          "---",

          // {
          //     opcode: 'sonarRead',
          //     text: formatMessage({
          //         id: 'arduinoUno.pins.sonarRead',
          //         default: 'Read Sonar value from PORT [PIN]',
          //         description: "Settiing sonar sensor"
          //     }),
          //     blockType: BlockType.REPORTER,
          //     arguments: {
          //         PIN: {
          //             type: ArgumentType.STRING,
          //             menu: 'RGB_Ports',
          //             defaultValue: RGB_Ports.Port1
          //         }
          //     }

          // },

          // {
          //     opcode: 'proximityBegin',
          //     text: formatMessage({
          //         id: 'arduinoUno.pins.proximityBegin',
          //         default: 'Begin Proximity [MODE] with Port [PIN]',
          //         description: 'Proximity Begin'
          //     }),
          //     blockType: BlockType.REPORTER,
          //     arguments: {
          //         MODE: {
          //             type: ArgumentType.STRING,
          //             menu: 'Proximity',
          //             defaultValue: Proximity.One
          //         },
          //         PIN: {
          //             type: ArgumentType.STRING,
          //             menu: 'Proximity_Ports',
          //             defaultValue: RGB_Ports.Port1
          //         }
          //     }
          // },

          "---",
          "---",
        ],
        menus: {
          pins: {
            items: this.PINS_MENU,
          },
          Board_led: {
            items: this.BOARD_MENU,
          },
          mode: {
            items: this.MODE_MENU,
          },
          analogPins: {
            items: this.ANALOG_PINS_MENU,
          },
          level: {
            acceptReporters: true,
            items: this.LEVEL_MENU,
          },
          pwmPins: {
            items: this.PWM_PINS_MENU,
          },
          boardLed_Level: {
            items: this.BOARDLED_LEVEL_MENU,
          },
          RGB_Ports: {
            items: this.RGB_Ports_MENU,
          },
          RGB_Type: {
            items: this.RGB_Type_MENU,
          },
          RGB_Colors: {
            items: this.RGB_Colors_MENU,
          },
          Motor_Ports: {
            items: this.Motor_Ports_MENU,
          },
          Bot_MOVE: {
            items: this.Bot_MOVE_MENU,
          },
          Direction: {
            items: this.Direction_MENU,
          },
          Proximity_Ports: {
            items: this.Proximity_Port_MENU,
          },
          Proximity: {
            items: this.Proximity_MENU,
          },
          servo_num: {
            items: this.servo_num_MENU,
          },
        },
      },
      // serial
      {
        id: "serial",
        name: formatMessage({
          id: "arduinoUno.category.serial",
          default: "Serial",
          description: "The name of the arduino uno device serial category",
        }),
        color1: "#9966FF",
        color2: "#774DCB",
        color3: "#774DCB",

        blocks: [
          {
            opcode: "serialBegin",
            text: formatMessage({
              id: "arduinoUno.serial.serialBegin",
              default: "serial begin baudrate [VALUE]",
              description: "arduinoUno serial begin",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              VALUE: {
                type: ArgumentType.STRING,
                menu: "baudrate",
                defaultValue: Buadrate.B9600,
              },
            },
            programMode: [ProgramModeType.UPLOAD],
          },
          {
            opcode: "serialPrint",
            text: formatMessage({
              id: "arduinoUno.serial.serialPrint",
              default: "serial print [VALUE] [EOL]",
              description: "arduinoUno serial print",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              VALUE: {
                type: ArgumentType.STRING,
                defaultValue: "BixCode World",
              },
              EOL: {
                type: ArgumentType.STRING,
                menu: "eol",
                defaultValue: Eol.Warp,
              },
            },
            programMode: [ProgramModeType.UPLOAD],
          },
          {
            opcode: "serialAvailable",
            text: formatMessage({
              id: "arduinoUno.serial.serialAvailable",
              default: "serial available data length",
              description: "arduinoUno serial available data length",
            }),
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            programMode: [ProgramModeType.UPLOAD],
          },
          {
            opcode: "serialReadData",
            text: formatMessage({
              id: "arduinoUno.serial.serialReadData",
              default: "serial read data",
              description: "arduinoUno serial read data",
            }),
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            programMode: [ProgramModeType.UPLOAD],
          },
        ],
        menus: {
          baudrate: {
            items: this.BAUDTATE_MENU,
          },
          eol: {
            items: this.EOL_MENU,
          },
        },
      },
      //data
      {
        id: "data",
        name: formatMessage({
          id: "arduinoUno.category.data",
          default: "Data",
          description: "The name of the arduino uno device data category",
        }),
        color1: "#CF63CF",
        color2: "#C94FC9",
        color3: "#BD42BD",
        blocks: [
          {
            opcode: "dataMap",
            text: formatMessage({
              id: "arduinoUno.data.dataMap",
              default: "map [DATA] from ([ARG0], [ARG1]) to ([ARG2], [ARG3])",
              description: "arduinoUno data map",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DATA: {
                type: ArgumentType.NUMBER,
                defaultValue: "50",
              },
              ARG0: {
                type: ArgumentType.NUMBER,
                defaultValue: "1",
              },
              ARG1: {
                type: ArgumentType.NUMBER,
                defaultValue: "100",
              },
              ARG2: {
                type: ArgumentType.NUMBER,
                defaultValue: "1",
              },
              ARG3: {
                type: ArgumentType.NUMBER,
                defaultValue: "1000",
              },
            },
            programMode: [ProgramModeType.UPLOAD],
          },
          {
            opcode: "dataConstrain",
            text: formatMessage({
              id: "arduinoUno.data.dataConstrain",
              default: "constrain [DATA] between ([ARG0], [ARG1])",
              description: "arduinoUno data constrain",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DATA: {
                type: ArgumentType.NUMBER,
                defaultValue: "50",
              },
              ARG0: {
                type: ArgumentType.NUMBER,
                defaultValue: "1",
              },
              ARG1: {
                type: ArgumentType.NUMBER,
                defaultValue: "100",
              },
            },
            programMode: [ProgramModeType.UPLOAD],
          },
          "---",
          {
            opcode: "dataConvert",
            text: formatMessage({
              id: "arduinoUno.data.dataConvert",
              default: "convert [DATA] to [TYPE]",
              description: "arduinoUno data convert",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DATA: {
                type: ArgumentType.STRING,
                defaultValue: "123",
              },
              TYPE: {
                type: ArgumentType.STRING,
                menu: "dataType",
                defaultValue: DataType.Integer,
              },
            },
            programMode: [ProgramModeType.UPLOAD],
          },
          {
            opcode: "dataConvertASCIICharacter",
            text: formatMessage({
              id: "arduinoUno.data.dataConvertASCIICharacter",
              default: "convert [DATA] to ASCII character",
              description: "arduinoUno data convert to ASCII character",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DATA: {
                type: ArgumentType.NUMBER,
                defaultValue: "97",
              },
            },
            programMode: [ProgramModeType.UPLOAD],
          },
          {
            opcode: "dataConvertASCIINumber",
            text: formatMessage({
              id: "arduinoUno.data.dataConvertASCIINumber",
              default: "convert [DATA] to ASCII nubmer",
              description: "arduinoUno data convert to ASCII nubmer",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DATA: {
                type: ArgumentType.STRING,
                defaultValue: "a",
              },
            },
            programMode: [ProgramModeType.UPLOAD],
          },
        ],
        menus: {
          dataType: {
            items: this.DATA_TYPE_MENU,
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
  setBoardLed(args) {
    this._peripheral.setBoardLed(args.PIN, args.LEVEL);
    return Promise.resolve();
  }

  /**
   * Set pin digital out level.
   * @param {object} args - the block's arguments.
   * @return {Promise} - a Promise that resolves after the set pin digital out level is done.
   */
  setDigitalOutput(args) {
    this._peripheral.setDigitalOutput(args.PIN, args.LEVEL);
    return Promise.resolve();
  }

  /**
   * Set pin pwm out value.
   * @param {object} args - the block's arguments.
   * @return {Promise} - a Promise that resolves after the set pin pwm out value is done.
   */
  setPwmOutput(args) {
    this._peripheral.setPwmOutput(args.PIN, args.OUT);
    return Promise.resolve();
  }

  /**
   * Read pin digital level.
   * @param {object} args - the block's arguments.
   * @return {boolean} - true if read high level, false if read low level.
   */
  readDigitalPin(args) {
    return this._peripheral.readDigitalPin(args.PIN);
  }

  /**
   * Read analog pin.
   * @param {object} args - the block's arguments.
   * @return {number} - analog value fo the pin.
   */
  readAnalogPin(args) {
    return this._peripheral.readAnalogPin(args.PIN);
  }

  /**
   * Set servo out put.
   * @param {object} args - the block's arguments.
   * @return {Promise} - a Promise that resolves after the set servo out value is done.
   */
  setServoOutput(args) {
    this._peripheral.setServoOutput(args.PIN, args.OUT);
    return Promise.resolve();
  }
}

module.exports = OpenBlockModularDevice;
