const formatMessage = require("format-message");

const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const ProgramModeType = require("../../extension-support/program-mode-type");

const ArduinoPeripheral = require("../common/arduino-peripheral");

const icon =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHkAAAB5CAMAAAAqJH57AAADAFBMVEUAAAAnLjMlKzAzO0IoLjUeIycjKC0hJiorMTYxOT8kX6MZHSImZK0tLzAdHR0uNTwsdcooJycjJCM7NC0pKioiWZo9Pj2ljnYVFxlIQTogHRkzJhkzMzEYFhMlLDETEhA3NzdFOzAuJhoNDQ00KSA/OTNMPy80Lykqa7kXHS9aSTQrcMEfUo+vln67oIZaUENKOClTQi8hToM6MCJCNCTGq48VM1koHxRpVDlPJCQcIjRJRkNvYVM1NTNTU1OAgICCcWBTRzvavJ5hTDNEREQ3Ojw+Pz9uc20rW5UkKDZWMS+Pe2iwsrIwMzVqQzZiKiciRnEoKCclJCMeHBsoJyeLioUYPGebhG8tMTM1Njc4PD4qO1ApKScrM0I1OTugo58zO0FjY2NwWT8tWIkiJCUtTnN6YUiTalVhUTE0MzHAwcFoVUQsMDIyNDVdTTpSRTd/QDhNTUtrVTomYKamkHkxMTAsMDIxMDB1ci20rTOMclM4W7FnYyBqZ1dzWj5PQjOVfWNcTTqdTz8rKyssQ145PD9hTz1URjcnIx6mk3xbQi6DTT8tXp4oY6mMgyg4aEitrKxQTUk5EhI6P0M7QUUaMUlfSzY1P0r///9dTjQtLzBpUzhXV0d4YUSCdCQpP2a0m4IyPkt7e3p0YEhLQTVlUjzKy8yUmJW1nINGPThOTkxvY1FRUCE/REialSyqmIUYKEJlUTm+pImjcWAlVIzAwMCTf22NkI3c3Nzf3t88Wm+4n4a+q5fIp5U9Y7iKempbelitra1ufpNPXGA0Mi9bW1koQF/w8PDBJSWenZ7gMTFyW0akc2SFXlk8QkbR0NAsWpHU1dWoWkm1UkY8RlG3oIdLb3jNsZWHbU10amKXn5czMzOnJyDCwsIrTHOEa0u1fClVa3iZmZk1TTQnW5pDdkiDfHRaWVnj4uKteGpLbpiie2J9dGglWphugn46Nzm5n4O0MjKur7CXIiKqVVVNc8x+ZEbfn2C9s6dlVUGknjCQSz5kg3skfSvfQEDb29t7LhHGAAABAHRSTlMA//////////////////////////7////////////////+//////z////////+//7///////7+///////+VQcE///+/SQpEv3//////oH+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";
const led_svg =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAyAAAAMgCAMAAADsrvZaAAADAFBMVEUAAACS0/UAAABhsuTQz84AAAA1TFgAAAAAAAAGCAqamZllZWQxRlIAAACQ0PEAAAAAAAB7e3qDg4IgO0wEBwkAAAAAAAAAAAArT2UjQFIQFxs6a4kAAAAAAAALFBotLS0BAQIAAABYf5OAx+8AAACR0vWQ0fQAAAARGBwAAACAx+96w+2CyO8AAAAAAAAAAAB3wewAAACFyvC0s7NhYWAAAAAAAAAAAAAAAACNz/N9xe4AAAB0v+pis+UTJC5lteUAAAAAAAAAAABotueKzvIAAABjs+QAAAAAAABwvOkAAAAAAAAAAAAAAAAAAAAAAAAAAABruugGCg0CAwRtuugAAABhsuQAAAAAAAAAAABgr+ALEhYAAAAFCAsAAAAAAAAAAAAAAAA8b44AAACIzPEcKS8AAAAAAAAIDhEAAAAAAAAAAABot+YAAABHgqZWnspFY3MAAAAAAAAAAABhseNhsuQlRFhNjbUAAABLirAAAAAAAAAAAACLyemGweASISsAAAAAAACIxeWNzO1Xoc5aptQRHydquOdZo9E3ZYFcqdhBXm4AAABNb4FUmsVerN0AAAADBgd8s9AWKTQSGx80YHtPkbotUmkYLDh6sM1+t9Q5aIUpPEWDvdtlkqkAAABJh61JaXoyXHUeLDJqmrMUJS9xveonOEEtQUsaLz09WGYNFx53rclnla1AXGtDep0wRVAPGyNhjaN0psFAdZUOFhobMkAnSFxSlcAeN0ZhsuNgs+RBd5giPlAeOUliseQ2T1tiseNhsuRhseQNFhtSdolsnbdWfJAZIylchZoUHSIoSl9PcoUvVm9jjqV1qsVeiJ6ButhhseQWICVvvOk+cZIySFRhsuQhMDg5U2AkND1gtORhsuMqTWNhs+NhsuRisuNhsuRhsuRwo7xUeYxZgZZhs+EdNENhsuN5w+0bGxxhsuUaJStgv99TmMKGhYRnr9tmmcwWFhaAgP9XV1YSISomO0c6Ojk9PT1hs+Rmqt0SISpbtu0iISGPzu9ms+aZ+TQ0AAABAHRSTlMA/////4j/9bP/////NP/P2f/////MVaj/////qhH////8//8C//8V/wXA//8J+er/8f///+Y63A7//3b/////lLae//8w/+Ec/2HWynCM7SD/////o3PSsVP//sX/kSR8J/9Y//9Qf/+uGUX/v////0uaW/9u//+6/yqGSP///2c//////////////4L///9C//////////////////9r//////////////////////////////////9TMf///0X/O0xa//////////////////9g//////P///8pZv/P+7LnIf///xn/2///xP8Is///Bf8C/+fo//+7D/oO//8UWwuyjQAAHodJREFUeJzt3XmcVtV5wHHwrUtaibSChgh2xg6SaTJMxhaGlGgBRYiyCVIQETBGBAwIQhWQJJjgglHcNYsRjWk0mkRjNCaN2dqYmETTpjF707RZa2r3fUv7zsAAI+c8733vPc993nvO7/tX+/n4ie/cc37O3Peec+4QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlG3S+RNXbl+x7NgjNq8dOXJ474S5M2ZN2Th58fC5c3t7jxq5dPPm0dOumL3x4ulrOq0/KVCizuUbZk/Z3Dv+kMy6Zy28aOOwMdYfHFC2/II5U3vbs5cx2Nyl02ZP7LL+GQAN8865YvPcvGkcoH3RtN3DqAQxOX/36u4Abew3ftYVFxMJYjBz47QZQePYF8naFRO5fUeVdVy57EyVOAb0LD5jnPUPCeTSMXHZBNU69mhfOnum9Y8KNKlr5cIQd+RZG5k8z/oHBrKbOK2ntDr2mrV9kvVPDWSxZvaisuvoN370xdY/OtBA58rFuZ8DFte7gtsRtLBxF5VxWy5pX3yl9UUA3JYvO9w4j35HbeTpCFrPTUdYl7HPjMncsKOldG48yrqKQXqW8b0vWkbHxuHWRRxk/BTu19EajtFdTpLX+GWsQoG9i0dal+B1OInA2LZZ1hWIeq7ndh12zm+db658us/osL5KSNSkOU1sK89m1X0faQv9vzlyovWFQoo6zgjw1HzB4xfeddjbb3jmqRNOePTRD/3oXWOHnvgPl697+MlvHPfu229/9olP3/qR84r/Sw5ZyBdaKNvEQjcfC75814M//tAtbx16sBOvqQ1y4yVbXv/sp06ZX+Rf17OC/bko05hpuSfruXfde/ctv3CUMeA1pw4uZK9rt7z7sqtz//3Ve5P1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";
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
const Direction = {
  clk: "Clockwise",
  aclk: "AntiClockwise",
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
        text: "2",
        value: RGB_Ports.Port2,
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
          id: "arduinoUno.category.SpaceRover",
          default: "Space Rover",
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

          // {
          //     opcode: 'setRGBLed',
          //     text: formatMessage({
          //         id: 'arduinoUno.pins.set_RGB_Led',
          //         default: '[LED_IMAGE] RGB Begin with Port [PIN] & Type [MODE]',
          //         description: 'arduinoUno set_RGB_Led'
          //     }),
          //     blockType: BlockType.COMMAND,
          //     arguments: {
          //         LED_IMAGE: {
          //             type: ArgumentType.IMAGE,
          //             dataURI: led_svg,
          //             alt: 'LED_IMAGE',
          //             flipRTL: true
          //         },
          //         PIN: {
          //             type: ArgumentType.STRING,
          //             menu: 'RGB_Ports',
          //             defaultValue: RGB_Ports.Port1
          //         },
          //         MODE: {
          //             type: ArgumentType.STRING,
          //             menu: 'RGB_Type',
          //             defaultValue: RGB_Type.Common_Cathode
          //         }
          //     }
          // },
          // {
          //     opcode: 'setRGBLedOUT',
          //     text: formatMessage({
          //         id: 'arduinoUno.pins.set_RGB_LedOUT',
          //         default: 'Set RGB LED with Port [PIN] Color [MODE] Mode [LEVEL]',
          //         description: 'arduinoUno set_RGB_Led'
          //     }),
          //     blockType: BlockType.COMMAND,
          //     arguments: {
          //         PIN: {
          //             type: ArgumentType.STRING,
          //             menu: 'RGB_Ports',
          //             defaultValue: RGB_Ports.Port1
          //         },
          //         MODE:{
          //             type: ArgumentType.STRING,
          //             menu: "RGB_Colors",
          //             defaultValue: RGB_Colors.Red
          //         },
          //         LEVEL: {
          //             type: ArgumentType.STRING,
          //             menu: 'level',
          //             defaultValue: Level.High
          //         }
          //     }

          // },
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

          {
            opcode: "sonarRead",
            text: formatMessage({
              id: "arduinoUno.pins.sonarRead",
              default: "Read Sonar value from PORT [PIN]",
              description: "Settiing sonar sensor",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "RGB_Ports",
                defaultValue: RGB_Ports.Port1,
              },
            },
          },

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
          Direction: {
            items: this.Direction_MENU,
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
