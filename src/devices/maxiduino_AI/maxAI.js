const formatMessage = require("format-message");

const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");

const CommonPeripheral = require("../common/common-peripheral");

/**
 * The list of USB device filters.
 * @readonly
 */
const PNPID_LIST = ["USB\\VID_0403&PID_6010", "USB\\VID_1A86&PID_7523"];

/**
 * Configuration of serialport
 * @readonly
 */
const SERIAL_CONFIG = {
  baudRate: 115200,
  dataBits: 8,
  stopBits: 1,
  dtr: false,
  rts: false,
};

/**
 * Configuration of flash.
 * @readonly
 */
const DIVECE_OPT = {
  type: "ESP32",
};

const LedState = {
  On: "on",
  Off: "off",
};

const digital_Pins = {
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
};

const analog_Pins = {
  A0: "0",
  A1: "1",
  A2: "2",
  A3: "3",
  A4: "4",
  A5: "5",
};
const motor_pins = {
  M1: "1",
  M2: "2",
  M3: "3",
  M4: "4",
};
const size_value = {
  Width: "Width",
  Height: "Height",
  format: "format",
  size: "size",
};
const color_value = {
  Grayscale: "grayscale",
  ColorMap: "rgb565",
  RainBowChart: "rainbow",
};

const fill_menu_values = {
  open: "True",
  close: "False",
};

const Level = {
  High: "1",
  Low: "0",
};

const dimensions_values = {
  x16: "16x16",
  x24: "24x24",
  x32: "32x32",
  x48: "48x48",
  x64: "64x64",
};

const AI_Yolo2_values = {
  x: "x",
  y: "y",
  classid: "classid",
  value: "value",
};

// camera dropdown values
const frame_format_values = {
  RGB: "RGB565",
  GrayScale: "GRAYSCALE",
};

const frame_size_values = {
  x320: "QVGA",
  x160: "QQVGA",
  x80: "QQQVGA",
  x640: "VGA",
};
const capture_state = {
  On: "1",
  Off: "0",
};

const camera_mode_values = {
  HorizontalMirror: "set_hmirror",
  VerticalFlip: "set_vflip",
  ColorBar: "set_colorbar",
  AutoGain: "set_auto_gain",
  AutoWhiteBalance: "set_auto_whitebal",
  Power: "shutdown",
};

const camera_connection_values = {
  Open: "True",
  Close: "False",
};

const camera_contrast_values = {
  ContrastRatio: "contrast",
  Brightness: "brightness",
  Saturation: "saturation",
};
const camera_settings_values = {
  ResolutionWidth: "width",
  ResolutionHeight: "height",
  SetValueGain: "get_gain_db",
  FrameBufferImage: "get_fb",
  TypeID: "get_id",
};
// WIFI Blocks
const wifi_init_values = {
  Hardware: "hardware",
  Software: "software",
};
const wifi_connection_info_values = {
  Information: "ifconfig",
  Status: "isconnected",
};
const lcd_color_values = {
  Black: "BLACK",
  White: "WHITE",
  Red: "RED",
  Green: "GREEN",
  Blue: "BLUE",
  Yellow: "YELLOW",
  Cyan: "CYAN",
  Magenta: "MAGENTA",
  Orange: "ORANGE",
  Purple: "PURPLE",
  Gray: "GRAY",
  Brown: "BROWN",
};
const lcd_screen_rotation_values = {
  Degree0: 0,
  Degree90: 1,
  Degree180: 2,
  Degree270: 3,
};
const lcd_screen_mirror_values = {
  True: "1",
  False: "0",
};
const lcd_resolution_side_values = {
  Width: "width",
  Height: "height",
};
const sound_state_values = {
  On: "1",
  Off: "0",
};
const trace_parse_state_values = {
  XYWH: "rect",
  X: "x",
  Y: "y",
  W: "w",
  H: "h",
  CenterX: "cx",
  CenterY: "cy",
  PixelCount: "pixels",
  Radian: "rotation",
  Code: "code",
  Count: "count",
  Area: "area",
  Density: "density",
};
const color_resolution_state_values = {
  Grayscale: "value",
  LValueLAB: "l_value",
  AValueLAB: "a_value",
  BValueLAB: "b_value",
};
const barcode_parse_state_values = {
  X: "x",
  Y: "y",
  W: "w",
  H: "h",
  Payload: "payload",
  Type: "type",
  Rotation: "rotation",
  ID: "id",
  PAYLOAD: "payload",
};
/**
 * Manage communication with a microPython peripheral over a OpenBlock Link client socket.
 */
class ESP32 extends CommonPeripheral {
  /**
   * Construct a microPython communication object.
   * @param {Runtime} runtime - the OpenBlock runtime
   * @param {string} deviceId - the id of the deivce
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
 * OpenBlock blocks to interact with a microPython peripheral.
 */
class OpenBlockESP32Device {
  /**
   * @return {string} - the ID of this deivce.
   */
  get DEVICE_ID() {
    return "maxAI";
  }

  get LEDSTATE_MENU() {
    return [
      {
        text: formatMessage({
          id: "microPython.ledState.on",
          default: "on",
          description: "label for led state on",
        }),
        value: LedState.On,
      },
      {
        text: formatMessage({
          id: "microPython.ledState.off",
          default: "off",
          description: "label for led state off",
        }),
        value: LedState.Off,
      },
    ];
  }

  get DIGITAL_MENU() {
    return [
      {
        text: "D0",
        value: digital_Pins.D0,
      },
      {
        text: "D1",
        value: digital_Pins.D1,
      },
      {
        text: "D2",
        value: digital_Pins.D2,
      },
      {
        text: "D3",
        value: digital_Pins.D3,
      },
      {
        text: "D4",
        value: digital_Pins.D4,
      },
      {
        text: "D5",
        value: digital_Pins.D5,
      },
      {
        text: "D6",
        value: digital_Pins.D6,
      },
      {
        text: "D7",
        value: digital_Pins.D7,
      },
      {
        text: "D8",
        value: digital_Pins.D8,
      },
      {
        text: "D9",
        value: digital_Pins.D9,
      },
      {
        text: "D10",
        value: digital_Pins.D10,
      },
      {
        text: "D11",
        value: digital_Pins.D11,
      },
      {
        text: "D12",
        value: digital_Pins.D12,
      },
      {
        text: "D13",
        value: digital_Pins.D13,
      },
    ];
  }

  get LEVEL_MENU() {
    return [
      {
        text: formatMessage({
          id: "microPython.levelMenu.high",
          default: "high",
          description: "label for high level",
        }),
        value: Level.High,
      },
      {
        text: formatMessage({
          id: "microPython.levelMenu.low",
          default: "low",
          description: "label for low level",
        }),
        value: Level.Low,
      },
    ];
  }

  get ANALOG_PINS_MENU() {
    return [
      {
        text: "A0",
        value: analog_Pins.A0,
      },
      {
        text: "A1",
        value: analog_Pins.A1,
      },
      {
        text: "A2",
        value: analog_Pins.A2,
      },
      {
        text: "A3",
        value: analog_Pins.A3,
      },
      {
        text: "A4",
        value: analog_Pins.A4,
      },
      {
        text: "A5",
        value: analog_Pins.A5,
      },
    ];
  }
  get MOTOR_MENU() {
    return [
      {
        text: "M1",
        value: motor_pins.M1,
      },
      {
        text: "M2",
        value: motor_pins.M2,
      },
      {
        text: "M3",
        value: motor_pins.M3,
      },
      {
        text: "M4",
        value: motor_pins.M4,
      },
    ];
  }
  get SIZE_M() {
    return [
      {
        text: "Width",
        value: size_value.Width,
      },
      {
        text: "Height",
        value: size_value.Height,
      },
      {
        text: "format",
        value: size_value.format,
      },
      {
        text: "size",
        value: size_value.size,
      },
    ];
  }
  get COLOR_MENU() {
    return [
      {
        text: "Grayscale",
        value: color_value.Grayscale,
      },
      {
        text: "Color Map",
        value: color_value.ColorMap,
      },
      {
        text: "Rainbow Chart",
        value: color_value.RainBowChart,
      },
    ];
  }
  get FILL_MENU() {
    return [
      {
        text: "close",
        value: fill_menu_values.close,
      },
      {
        text: "open",
        value: fill_menu_values.open,
      },
    ];
  }
  get Dimensions_Menu() {
    return [
      { text: "16 x 16", value: dimensions_values.x16 },
      { text: "24 x 24", value: dimensions_values.x24 },
      { text: "32 x 32", value: dimensions_values.x32 },
      { text: "48 x 48", value: dimensions_values.x48 },
      { text: "64 x 64", value: dimensions_values.x64 },
    ];
  }

  get Trace_Parse_State_Menu() {
    return [
      { text: "xywh", value: trace_parse_state_values.XYWH },
      { text: "x", value: trace_parse_state_values.X },
      { text: "y", value: trace_parse_state_values.Y },
      { text: "w", value: trace_parse_state_values.W },
      { text: "h", value: trace_parse_state_values.H },
      { text: "Center-x", value: trace_parse_state_values.CenterX },
      { text: "Center-y", value: trace_parse_state_values.CenterY },
      { text: "pixel count", value: trace_parse_state_values.PixelCount },
      { text: "radian", value: trace_parse_state_values.Radian },
      { text: "code", value: trace_parse_state_values.Code },
      { text: "count", value: trace_parse_state_values.Count },
      { text: "area", value: trace_parse_state_values.Area },
      { text: "Density", value: trace_parse_state_values.Density },
    ];
  }
  get Color_Resolution_State_Menu() {
    return [
      { text: "Grayscale", value: color_resolution_state_values.Grayscale },
      {
        text: "L value of LAB",
        value: color_resolution_state_values.LValueLAB,
      },
      {
        text: "A value of LAB",
        value: color_resolution_state_values.AValueLAB,
      },
      {
        text: "B value of LAB",
        value: color_resolution_state_values.BValueLAB,
      },
    ];
  }
  get AI_Yolo2_MENU() {
    return [
      {
        text: "x",
        value: AI_Yolo2_values.x,
      },
      {
        text: "y",
        value: AI_Yolo2_values.y,
      },
      {
        text: "classid",
        value: AI_Yolo2_values.classid,
      },
      {
        text: "value",
        value: AI_Yolo2_values.value,
      },
    ];
  }
  // camera block menus
  get Camera_Frame_Menu() {
    return [
      {
        text: "RGB",
        value: frame_format_values.RGB,
      },
      {
        text: "Grayscale",
        value: frame_format_values.GrayScale,
      },
    ];
  }
  get Camera_Frame_Size() {
    return [
      {
        text: "320 x 240",
        value: frame_size_values.x320,
      },
      {
        text: "160 x 120",
        value: frame_size_values.x160,
      },
      {
        text: "80 x 60",
        value: frame_size_values.x80,
      },
      {
        text: "640 x 480",
        value: frame_size_values.x640,
      },
    ];
  }
  get Camera_Capture_State() {
    return [
      {
        text: "on",
        value: capture_state.On,
      },
      {
        text: "off",
        value: capture_state.Off,
      },
    ];
  }
  get Camera_Mode_Menu() {
    return [
      {
        text: "Horizontal Mirror",
        value: camera_mode_values.HorizontalMirror,
      },
      {
        text: "Vertical Flip",
        value: camera_mode_values.VerticalFlip,
      },
      {
        text: "Color Bar",
        value: camera_mode_values.ColorBar,
      },
      {
        text: "Auto Gain",
        value: camera_mode_values.AutoGain,
      },
      {
        text: "Auto White Balance",
        value: camera_mode_values.AutoWhiteBalance,
      },
      {
        text: "Power",
        value: camera_mode_values.Power,
      },
    ];
  }
  get Camera_Connection_Menu() {
    return [
      {
        text: "Open",
        value: camera_connection_values.Open,
      },
      {
        text: "Close",
        value: camera_connection_values.Close,
      },
    ];
  }
  get Camera_Contrast_Menu() {
    return [
      { text: "Contrast Ratio", value: camera_contrast_values.ContrastRatio },
      { text: "Brightness", value: camera_contrast_values.Brightness },
      { text: "Saturation", value: camera_contrast_values.Saturation },
    ];
  }
  get Camera_Settings_Menu() {
    return [
      {
        text: "Resolution Width",
        value: camera_settings_values.ResolutionWidth,
      },
      {
        text: "Resolution Height",
        value: camera_settings_values.ResolutionHeight,
      },
      { text: "Set Value Gain", value: camera_settings_values.SetValueGain },
      {
        text: "Frame Buffer Image",
        value: camera_settings_values.FrameBufferImage,
      },
      { text: "Type ID", value: camera_settings_values.TypeID },
    ];
  }
  get WiFi_Init_Menu() {
    return [
      { text: "Hardware", value: wifi_init_values.Hardware },
      { text: "Software", value: wifi_init_values.Software },
    ];
  }
  get WiFi_Connection_Info_Menu() {
    return [
      { text: "Information", value: wifi_connection_info_values.Information },
      { text: "Status", value: wifi_connection_info_values.Status },
    ];
  }
  get LCD_Color_Menu() {
    return [
      { text: "Black", value: lcd_color_values.Black },
      { text: "White", value: lcd_color_values.White },
      { text: "Red", value: lcd_color_values.Red },
      { text: "Green", value: lcd_color_values.Green },
      { text: "Blue", value: lcd_color_values.Blue },
      { text: "Yellow", value: lcd_color_values.Yellow },
      { text: "Cyan", value: lcd_color_values.Cyan },
      { text: "Magenta", value: lcd_color_values.Magenta },
      { text: "Orange", value: lcd_color_values.Orange },
      { text: "Purple", value: lcd_color_values.Purple },
      { text: "Gray", value: lcd_color_values.Gray },
      { text: "Brown", value: lcd_color_values.Brown },
    ];
  }
  get LCD_Screen_Rotation_Menu() {
    return [
      { text: "0°", value: lcd_screen_rotation_values.Degree0 },
      { text: "90°", value: lcd_screen_rotation_values.Degree90 },
      { text: "180°", value: lcd_screen_rotation_values.Degree180 },
      { text: "270°", value: lcd_screen_rotation_values.Degree270 },
    ];
  }
  get LCD_Screen_Mirror_Menu() {
    return [
      { text: "True", value: lcd_screen_mirror_values.True },
      { text: "False", value: lcd_screen_mirror_values.False },
    ];
  }
  get LCD_Resolution_Side_Menu() {
    return [
      { text: "Width", value: lcd_resolution_side_values.Width },
      { text: "Height", value: lcd_resolution_side_values.Height },
    ];
  }
  get Sound_State_Menu() {
    return [
      { text: "On", value: sound_state_values.On },
      { text: "Off", value: sound_state_values.Off },
    ];
  }
  get Barcode_Parse_State_Menu() {
    return [
      { text: "x", value: barcode_parse_state_values.X },
      { text: "y", value: barcode_parse_state_values.Y },
      { text: "w", value: barcode_parse_state_values.W },
      { text: "h", value: barcode_parse_state_values.H },
      { text: "payload", value: barcode_parse_state_values.Payload },
      { text: "type", value: barcode_parse_state_values.Type },
      { text: "rotation", value: barcode_parse_state_values.Rotation },
      { text: "id", value: barcode_parse_state_values.ID },
      { text: "payload", value: barcode_parse_state_values.PAYLOAD },
    ];
  }

  /**
   * Construct a set of microPython blocks.
   * @param {Runtime} runtime - the OpenBlock runtime.
   * @param {string} originalDeviceId - the original id of the peripheral, like xxx_arduinoUno
   */
  constructor(runtime, originalDeviceId) {
    /**
     * The OpenBlock runtime.
     * @type {Runtime}
     */
    this.runtime = runtime;

    // Create a new microPython peripheral instance
    this._peripheral = new ESP32(
      this.runtime,
      this.DEVICE_ID,
      originalDeviceId
    );
  }

  /**
   * For loop implementation - iterate over a collection
   * @param {object} args - the block arguments
   * @returns {Promise} - a promise that resolves when the loop completes
   */
  getInfo() {
    return [
      {
        id: "pins",
        name: formatMessage({
          id: "microPython.category.pins",
          default: "pins",
          description: "The name of the microPython device pin category",
        }),
        color1: "#4C97FF",
        color2: "#3373CC",
        color3: "#3373CC",

        blocks: [
          {
            opcode: "setDigitalOutput",
            text: formatMessage({
              id: "microPython.pins.setDigitalOutput",
              default: "set digital pin [PIN] out [LEVEL]",
              description: "microPython set digital pin out",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: digital_Pins.D0,
              },
              LEVEL: {
                type: ArgumentType.STRING,
                menu: "level",
                defaultValue: Level.High,
              },
            },
          },
          {
            opcode: "setPwmOutput",
            text: formatMessage({
              id: "microPython.pins.setPwmOutput",
              default: "set pwm pin [PIN] out [OUT]",
              description: "microPython set pwm pin out",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: digital_Pins.D0,
              },
              OUT: {
                type: ArgumentType.UINT10_NUMBER,
                defaultValue: Level.High,
              },
            },
          },
          "---",
          {
            opcode: "valuePrint",
            text: formatMessage({
              id: "microPython.pins.print",
              default: "print [VALUE]",
              description: "print value",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              OUT: {
                type: ArgumentType.STRING,
                defaultValue: "hello bixcode",
              },
            },
          },
          "---",
          {
            opcode: "readDigitalPin",
            text: formatMessage({
              id: "microPython.pins.readDigitalPin",
              default: "read digital pin [PIN]",
              description: "microPython read digital pin",
            }),
            blockType: BlockType.BOOLEAN,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: analog_Pins.A0,
              },
            },
          },
          {
            opcode: "readAnalogPin",
            text: formatMessage({
              id: "microPython.pins.readAnalogPin",
              default: "read analog pin [PIN]",
              description: "microPython read analog pin",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "analogPins",
                defaultValue: analog_Pins.A0,
              },
            },
          },
          "---",
        ],
        menus: {
          pins: {
            items: this.DIGITAL_MENU,
          },
          level: {
            acceptReporters: true,
            items: this.LEVEL_MENU,
          },
          analogPins: {
            items: this.ANALOG_PINS_MENU,
          },
        },
      },

      {
        id: "DCMotor",
        name: formatMessage({
          id: "microPython.category.DCMotor",
          default: "DC_Motor",
          description: "The name of the microPython device sensor category",
        }),
        color1: "#4CBFE6",
        color2: "#2E8EB8",
        color3: "#2E8EB8",

        blocks: [
          {
            opcode: "dc_motor_run",
            text: formatMessage({
              id: "microPython.DCMotor.dc_motor_run",
              default: "run dc motor [STATE] with [SPEED] speed",
              description: "dc motor run",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "dcMotors",
                defaultValue: motor_pins.M1,
              },
              SPEED: {
                type: ArgumentType.NUMBER,
                defaultValue: 100,
              },
            },
          },
        ],
        menus: {
          dcMotors: {
            items: this.MOTOR_MENU,
          },
        },
      },

      {
        id: "LaneDetection",
        name: formatMessage({
          id: "microPython.category.LaneDetection",
          default: "Lane Detection",
          description: "The name of the microPython lane detection category",
        }),
        color1: "#FF6680",
        color2: "#FF3355",
        color3: "#FF3355",

        blocks: [
          {
            opcode: "setupLineFollowing",
            text: formatMessage({
              id: "microPython.laneDetection.setupLineFollowing",
              default:
                "setup line following scan [SCAN] threshold [THRESH] speed [SPEED] PID [KP] [KD]",
              description: "Setup line following with all parameters",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              SCAN: {
                type: ArgumentType.NUMBER,
                defaultValue: 200,
              },
              THRESH: {
                type: ArgumentType.NUMBER,
                defaultValue: 70,
              },
              SPEED: {
                type: ArgumentType.NUMBER,
                defaultValue: 180,
              },
              KP: {
                type: ArgumentType.NUMBER,
                defaultValue: 0.8,
              },
              KD: {
                type: ArgumentType.NUMBER,
                defaultValue: 0.3,
              },
            },
          },
          {
            opcode: "followLine",
            text: formatMessage({
              id: "microPython.laneDetection.followLine",
              default: "follow line with debug [DEBUG]",
              description: "Follow line with optional debug visualization",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              DEBUG: {
                type: ArgumentType.STRING,
                menu: "boolMenu",
                defaultValue: "True",
              },
            },
          },
          {
            opcode: "stopRobot",
            text: formatMessage({
              id: "microPython.laneDetection.stopRobot",
              default: "stop robot",
              description: "Stop all robot motors",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "controlRobot",
            text: formatMessage({
              id: "microPython.laneDetection.controlRobot",
              default: "control robot [DIRECTION] speed [SPEED]",
              description: "Manual robot control",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              DIRECTION: {
                type: ArgumentType.STRING,
                menu: "directions",
                defaultValue: "forward",
              },
              SPEED: {
                type: ArgumentType.NUMBER,
                defaultValue: 180,
              },
            },
          },
          {
            opcode: "getLineInfo",
            text: formatMessage({
              id: "microPython.laneDetection.getLineInfo",
              default: "get line [INFO]",
              description: "Get line detection information",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              INFO: {
                type: ArgumentType.STRING,
                menu: "infoTypes",
                defaultValue: "center",
              },
            },
          },
          {
            opcode: "checkLineCondition",
            text: formatMessage({
              id: "microPython.laneDetection.checkLineCondition",
              default: "line [CONDITION] threshold [VALUE]",
              description: "Check line conditions",
            }),
            blockType: BlockType.BOOLEAN,
            arguments: {
              CONDITION: {
                type: ArgumentType.STRING,
                menu: "conditions",
                defaultValue: "line_found",
              },
              VALUE: {
                type: ArgumentType.NUMBER,
                defaultValue: 15,
              },
            },
          },
          {
            opcode: "adjustSettings",
            text: formatMessage({
              id: "microPython.laneDetection.adjustSettings",
              default: "adjust [SETTING] to [VALUE]",
              description: "Adjust line following settings",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              SETTING: {
                type: ArgumentType.STRING,
                menu: "settings",
                defaultValue: "speed",
              },
              VALUE: {
                type: ArgumentType.NUMBER,
                defaultValue: 180,
              },
            },
          },
        ],
        menus: {
          boolMenu: {
            acceptReporters: true,
            items: ["True", "False"],
          },
          directions: {
            acceptReporters: true,
            items: [
              "forward",
              "left",
              "right",
              "sharp_left",
              "sharp_right",
              "stop",
            ],
          },
          infoTypes: {
            acceptReporters: true,
            items: ["center", "error", "black_pixels"],
          },
          conditions: {
            acceptReporters: true,
            items: ["line_found", "centered", "sharp_turn_needed"],
          },
          settings: {
            acceptReporters: true,
            items: ["speed", "threshold", "scan_line", "kp", "kd"],
          },
        },
      },

      {
        id: "lcd",
        name: formatMessage({
          id: "microPython.category.lcd",
          default: "LCD",
          description: "The name of the microPython device lcd category",
        }),
        color1: "#D65CD6",
        color2: "#BD42BD",
        color3: "#BD42BD",

        blocks: [
          {
            opcode: "lcd_init",
            text: formatMessage({
              id: "microPython.lcd.lcd_init",
              default:
                "LCD initialization communication frequency [FREQUENCY] initial color [COLOR_CODE]",
              description: "lcd initialization with specific frequency",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              FREQUENCY: {
                type: ArgumentType.NUMBER,

                defaultValue: "15000000",
              },
              COLOR_CODE: {
                type: ArgumentType.STRING,
                defaultValue: "0000",
              },
            },
          },
          {
            opcode: "lcd_color",
            text: formatMessage({
              id: "microPython.lcd.lcd_color",
              default: "LCD system color [COLOR]",
              description: "lcd color",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              COLOR: {
                type: ArgumentType.STRING,
                menu: "lcdColorMenu",
                defaultValue: lcd_color_values.Black, // Set default to Black
              },
            },
          },
          {
            opcode: "lcd_clear",
            text: formatMessage({
              id: "microPython.lcd.lcd_clear",
              default: "LCD clear screen color [COLOR]",
              description: "lcd clear",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              COLOR: {
                type: ArgumentType.NUMBER,
                defaultValue: "0000",
              },
            },
          },
          {
            opcode: "lcd_display_image",
            text: formatMessage({
              id: "microPython.lcd.lcd_display_image",
              default: "LCD display image [IMAGE]",
              description: "lcd display image",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "lcd_screen_rotate",
            text: formatMessage({
              id: "microPython.lcd.lcd_screen_rotate",
              default: "Rotate LCD Screen [DEGREE]",
              description: "screen rotation",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              DEGREE: {
                type: ArgumentType.NUMBER,
                menu: "lcdScreenRotationMenu",
                defaultValue: lcd_screen_rotation_values.Degree90, // Set default to 90°
              },
            },
          },
          {
            opcode: "lcd_screen_mirror",
            text: formatMessage({
              id: "microPython.lcd.lcd_screen_mirror",
              default: "LCD screen mirror [MIRROR]",
              description: "screen mirror",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              MIRROR: {
                type: ArgumentType.STRING,
                menu: "lcdScreenMirrorMenu",
                defaultValue: lcd_screen_mirror_values.True, // Set default to True
              },
            },
          },
          {
            opcode: "lcd_text_display",
            text: formatMessage({
              id: "microPython.lcd.lcd_text-display",
              default:
                "LCD draw text x [X] y [Y] text [TEXT] text color [COLOR_CODE] background color [BG_COLOR]",
              description: "lcd itext display",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              X: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              Y: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              TEXT: {
                type: ArgumentType.STRING,
                defaultValue: "Hello",
              },
              COLOR_CODE: {
                type: ArgumentType.STRING,
                defaultValue: "0000",
              },
              BG_COLOR: {
                type: ArgumentType.STRING,
                defaultValue: "FFFF",
              },
            },
          },
          {
            opcode: "lcd_get_resolution",
            text: formatMessage({
              id: "microPython.lcd.lcd_get_resolution",
              default: "LCD get resolution of [SIDE]",
              description: "resolution side",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              SIDE: {
                type: ArgumentType.STRING,
                menu: "lcdResolutionSideMenu",
                defaultValue: lcd_resolution_side_values.Width, // Set default to Width
              },
            },
          },
        ],
        menus: {
          lcdColorMenu: {
            items: this.LCD_Color_Menu,
          },
          lcdScreenRotationMenu: {
            items: this.LCD_Screen_Rotation_Menu,
          },
          lcdScreenMirrorMenu: {
            items: this.LCD_Screen_Mirror_Menu,
          },
          lcdResolutionSideMenu: {
            items: this.LCD_Resolution_Side_Menu,
          },
        },
      },
      {
        id: "Sequence",
        name: formatMessage({
          id: "microPython.aiblock.Sequence",
          default: "Sequence",
          description: "Sequence Blocks",
        }),
        color1: "#77c9ad",
        color2: "#2b2b2b",
        color3: "#f4f4f4",

        blocks: [
          {
            opcode: "getlength",
            text: formatMessage({
              id: "microPython.Sequence.getlength",
              default: "get length [INDEX]",
              description: "get length",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              INDEX: {
                type: ArgumentType.STRING,
                defaultValue: "list_name",
              },
            },
          },

          {
            opcode: "getlistIndex",
            text: formatMessage({
              id: "microPython.Sequence.getlistIndex",
              default: "get list [LIST_NAME] index [INDEX] element",
              description: "getlist index",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              INDEX: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              LIST_NAME: {
                type: ArgumentType.STRING,
                defaultValue: "List_Name",
              },
            },
          },
          {
            opcode: "getValue",
            text: formatMessage({
              id: "microPython.Sequence.getValue",
              default: "[VALUE]",
              description: "get value",
            }),
            blockType: BlockType.BOOLEAN,
            arguments: {
              VALUE: {
                type: ArgumentType.STRING,
                defaultValue: "Name",
              },
            },
          },
        ],
        menus: {},
      },

      {
        id: "camera",
        name: formatMessage({
          id: "microPython.category.camera",
          default: "Camera",
          description: "camera blocks",
        }),
        color1: "#FF3399",
        color2: "#CC297A",
        color3: "#CC297A",

        blocks: [
          {
            opcode: "camera_init",
            text: formatMessage({
              id: "microPython.camera.camera_init",
              default:
                "Camera intializartion frame format [FORMAT] framesize [FRAMESIZE] graph capture [STATE] hop frames [FRAMES]",
              description: "microPython camera init",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              FORMAT: {
                type: ArgumentType.STRING,
                menu: "format",
                defaultValue: frame_format_values.RGB,
              },
              FRAMESIZE: {
                type: ArgumentType.STRING,
                menu: "frameSize",
                defaultValue: frame_size_values.x320,
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "onOff",
                defaultValue: capture_state.On,
              },
              FRAMES: {
                type: ArgumentType.NUMBER,
                defaultValue: "10",
              },
            },
          },
          {
            opcode: "camera_images",
            text: formatMessage({
              id: "microPython.camera.camera_images",
              default: "Camera to get images",
              description: "camera image",
            }),
            blockType: BlockType.REPORTER,
          },
          {
            opcode: "camera_mode",
            text: formatMessage({
              id: "microPython.camera.camera_mode",
              default: "Camera [CMODE] [CCON]",
              description: "microPython camera mode",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              CMODE: {
                type: ArgumentType.STRING,
                menu: "mode",
                defaultValue: camera_mode_values.AutoGain, // Set default to Auto Gain
              },
              CCON: {
                type: ArgumentType.STRING,
                menu: "connection",
                defaultValue: camera_connection_values.Open, // Set default to Open
              },
            },
          },
          {
            opcode: "camera_contrast",
            text: formatMessage({
              id: "microPython.camera.camera_contrast",
              default: "Camera set [CONTRAST] value to [VALUE]",
              description: "microPython camera contrast",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              CONTRAST: {
                type: ArgumentType.STRING,
                menu: "contrast",
                defaultValue: camera_contrast_values.Brightness, // Set default to an empty string
              },
              VALUE: {
                type: ArgumentType.STRING,
                defaultValue: "100", // Default value is a space
              },
            },
          },
          {
            opcode: "camera_window_size",
            text: formatMessage({
              id: "microPython.camera_contrast_ratio",
              default: "Camera set window width to [X] and height to [Y]",
              description: "microPython camera window size",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              X: {
                type: ArgumentType.NUMBER,
                defaultValue: 224,
              },
              Y: {
                type: ArgumentType.NUMBER,
                defaultValue: 224,
              },
            },
          },
          {
            opcode: "camera_settings",
            text: formatMessage({
              id: "microPython.camera.camera_settings",
              default: "Camera got [SETTING] ",
              description: "microPython camera settings",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              SETTING: {
                type: ArgumentType.STRING,
                menu: "settings",
                defaultValue: camera_settings_values.ResolutionWidth, // Set default to Resolution Width
              },
            },
          },
        ],
        menus: {
          format: {
            items: this.Camera_Frame_Menu,
          },
          frameSize: {
            items: this.Camera_Frame_Size,
          },
          onOff: {
            items: this.Camera_Capture_State,
          },
          mode: {
            items: this.Camera_Mode_Menu,
          },
          connection: {
            items: this.Camera_Connection_Menu,
          },
          contrast: {
            items: this.Camera_Contrast_Menu,
          },
          settings: {
            items: this.Camera_Settings_Menu,
          },
        },
      },
      {
        id: "WiFi",
        name: formatMessage({
          id: "microPython.category.WiFi",
          default: "WiFi",
          description: "wifi blocks",
        }),
        color1: "#9cb5b5",
        color2: "#CC297A",
        color3: "#CC297A",

        blocks: [
          {
            opcode: "WiFi_Init",
            text: formatMessage({
              id: "microPython.WiFi.wifi_init",
              default: "WiFi initialization [VALUE] SPI",
              description: "microPython console print",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              VALUE: {
                type: ArgumentType.STRING,
                menu: "wifiInit",
                defaultValue: wifi_init_values.Hardware, // Set default to Hardware
              },
            },
          },
          {
            opcode: "WiFi_Scan",
            text: formatMessage({
              id: "microPython.WiFi.WiFi_Scan",
              default: "WiFi Scanning",
              description: "microPython console print",
            }),
            blockType: BlockType.REPORTER,
          },
          {
            opcode: "WiFi_Op_mode",
            text: formatMessage({
              id: "microPython.WiFi.WiFi_Op_mode",
              default: "Open AP mode name [SSID] password [PASSWORD]",
              description: "microPython wifi connect",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              SSID: {
                type: ArgumentType.STRING,
                defaultValue: "ABC",
              },
              PASSWORD: {
                type: ArgumentType.STRING,
                defaultValue: 12345678,
              },
            },
          },

          {
            opcode: "WiFi_Connect",
            text: formatMessage({
              id: "microPython.WiFi.WiFi_Connect",
              default: "WiFi connection name [SSID] password [PASSWORD]",
              description: "microPython wifi connect",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              SSID: {
                type: ArgumentType.STRING,
                defaultValue: "ABC",
              },
              PASSWORD: {
                type: ArgumentType.STRING,
                defaultValue: 12345678,
              },
            },
          },
          {
            opcode: "WiFi_Connection_info",
            text: formatMessage({
              id: "microPython.WiFi.WiFi_Connection_info",
              default: "WiFi Connection [INFORMATION]",
              description: "microPython console print",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              INFORMATION: {
                type: ArgumentType.STRING,
                menu: "wifiConnectionInfo",
                defaultValue: wifi_connection_info_values.Information, // Set default to Information
              },
            },
          },
          {
            opcode: "WiFi_Disconnect",
            text: formatMessage({
              id: "microPython.WiFi.wifi_disconnect",
              default: "WiFi disconnect",
              description: "microPython wifi disconnect",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "WiFi_ping",
            text: formatMessage({
              id: "microPython.WiFi.wifi_ping_add",
              default: "WiFi ping network address [ADDRESS]",
              description: "microPython ping",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ADDRESS: {
                type: ArgumentType.STRING,
                defaultValue: "google.com",
              },
            },
          },
        ],
        menus: {
          wifiInit: {
            items: this.WiFi_Init_Menu,
          },
          wifiConnectionInfo: {
            items: this.WiFi_Connection_Info_Menu,
          },
        },
      },
      {
        id: "Audio",
        name: formatMessage({
          id: "microPython.category.Audio",
          default: "Audio",
          description: "audio blocks",
        }),
        color1: "#c98a77",
        color2: "#c9b1bd",
        color3: "#CC297A",

        blocks: [
          {
            opcode: "sound_init",
            text: formatMessage({
              id: "microPython.sound_init",
              default: "Sound [STATE]",
              description: "Sound init",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "State",
                defaultValue: sound_state_values.On, // Set default to On
              },
            },
          },
          {
            opcode: "Audio_Volume",
            text: formatMessage({
              id: "microPython.audio_volume",
              default: "Audio volume [VOLUME] %",
              description: "Audio Volume",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              VOLUME: {
                type: ArgumentType.NUMBER,
                defaultValue: 50,
              },
            },
          },
          {
            opcode: "Audio_Play",
            text: formatMessage({
              id: "microPython.audio_play",
              default: "Audio playback [SOUND_NAME]",
              description: "Audio play",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              SOUND_NAME: {
                type: ArgumentType.STRING,
                defaultValue: "1.wav",
              },
            },
          },
          {
            opcode: "Audio_Play_Status",
            text: formatMessage({
              id: "microPython.audio_play_status",
              default: "Audio playback status",
              description: "Audio playback status",
            }),
            blockType: BlockType.REPORTER,
          },
          {
            opcode: "Audio_Play_end",
            text: formatMessage({
              id: "microPython.audio_play_end",
              default: "Audio play end",
              description: "Audio play end",
            }),
            blockType: BlockType.COMMAND,
          },
        ],
        menus: {
          State: {
            items: this.Sound_State_Menu,
          },
        },
      },
      {
        id: "Video",
        name: formatMessage({
          id: "microPython.category.video",
          default: "Videos",
          description: "Video blocks",
        }),
        color1: "#c98a77",
        color2: "#c9b1bd",
        color3: "#CC297A",

        blocks: [
          {
            opcode: "Video_Volume",
            text: formatMessage({
              id: "microPython.Video.video_volume",
              default: "Video volume [VOLUME] %",
              description: "Video Volume",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              VOLUME: {
                type: ArgumentType.NUMBER,
                defaultValue: 50,
              },
            },
          },
          {
            opcode: "Video_Play",
            text: formatMessage({
              id: "microPython.Video.video_play",
              default: "Video playback [VIDEO_NAME]",
              description: "Video play",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              VIDEO_NAME: {
                type: ArgumentType.STRING,
                defaultValue: "1.avi",
              },
            },
          },
          {
            opcode: "Video_Play_Status",
            text: formatMessage({
              id: "microPython.Video.video_play_status",
              default: "Video playback status",
              description: "Audio playback status",
            }),
            blockType: BlockType.REPORTER,
          },
          {
            opcode: "Video_Play_end",
            text: formatMessage({
              id: "microPython.Video.video_play_end",
              default: "Video end",
              description: "Video play end",
            }),
            blockType: BlockType.COMMAND,
          },
          "---",
          {
            opcode: "Video_recording",
            text: formatMessage({
              id: "microPython.Video.Video_recording",
              default:
                "Video recording save path [PATH] frame rate FPS [FPS] compression ratio [RATIO] % audio recording [STATE] sample rate hz [FRE]",
              description: "Video play recording",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PATH: {
                type: ArgumentType.STRING,
                defaultValue: "/sd/main.avi",
              },
              FPS: {
                type: ArgumentType.NUMBER,
                defaultValue: 10,
              },
              RATIO: {
                type: ArgumentType.NUMBER,
                defaultValue: 50,
              },
              FRE: {
                type: ArgumentType.NUMBER,
                defaultValue: 44100,
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "State",
                defaultValue: sound_state_values.On,
              },
            },
          },
          {
            opcode: "Video_rec_obj",
            text: formatMessage({
              id: "microPython.video_rec_obj",
              default: "Video recording object [OBJ]",
              description: "Video play rec obj",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "Video_rec_end",
            text: formatMessage({
              id: "microPython.video_rec_end",
              default: "Video recording end",
              description: "Video play rec end",
            }),
            blockType: BlockType.COMMAND,
          },
        ],
        menus: {
          State: {
            items: this.Sound_State_Menu,
          },
        },
      },
      {
        id: "ImageProcess",
        name: formatMessage({
          id: "microPython.category.ImageProcess",
          default: "Image Processing",
          description: "The name of the esp32 arduino device pin category",
        }),
        color1: "#4C97FF",
        color2: "#3373CC",
        color3: "#3373CC",

        blocks: [
          // Image Processing block start
          {
            opcode: "getImagePath",
            text: formatMessage({
              id: "microPython.imageProcess.getImagePath",
              default: "Image open path [FILE_PATH]",
              description: "Open an image from the given path.",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              FILE_PATH: {
                type: ArgumentType.STRING,
                defaultValue: "test.jpg",
              },
            },
          },
          {
            opcode: "saveImage",
            text: formatMessage({
              id: "microPython.imageProcess.saveImage",
              default: "Save image [IMAGE] to path [FILE_PATH]",
              description: "Save an image to the specified path.",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              FILE_PATH: {
                type: ArgumentType.STRING,
                defaultValue: "test.jpg",
              },
            },
          },
          {
            opcode: "clearImage",
            text: formatMessage({
              id: "microPython.imageProcess.imageClear",
              default: "Image clear [TARGET]",
              description: "Clear the specified image.",
            }),
            blockType: BlockType.COMMAND,
            arguments: {},
          },
          {
            opcode: "getImagePoint",
            text: formatMessage({
              id: "microPython.imageProcess.getImagePoint",
              default:
                "image [Clear] get point x [xCordinate] y [yCordinate] color",
              description: "get image point",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              xCordinate: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              yCordinate: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
            },
          },
          {
            opcode: "getModification",
            text: formatMessage({
              id: "microPython.imageProcess.getModification",
              default:
                "image [Clear] modification point x [x] y [y] color R[R] G[G] B[B]",
              description: "get image modification point",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              R: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              G: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              B: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
            },
          },

          {
            opcode: "copyxywh",
            text: formatMessage({
              id: "microPython.imageProcess.copyxywh",
              default: "image [Clear] copy xywh ([x], [y], [w], [h])",
              description: "copy xywh",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              w: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              h: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
            },
          },
          {
            opcode: "imageCompression",
            text: formatMessage({
              id: "microPython.imageProcess.imageCompression",
              default: "image compression [Clear][Ratio]% ",
              description: "image compression",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              Ratio: {
                type: ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "getImageByte",
            text: formatMessage({
              id: "microPython.imageProcess.getImageByte",
              default: "image [Clear] byte array",
              description: "get image byte",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
          },
          {
            opcode: "getImageWidth",
            text: formatMessage({
              id: "microPython.imageProcess.getImageWidth",
              default: "image [Clear] get [STATE]",
              description: "get image width",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "size",
                defaultValue: size_value.Width,
              },
            },
          },
          {
            opcode: "changeColor",
            text: formatMessage({
              id: "microPython.imageProcess.changeColor",
              default: "image [Clear] converted to [STATE]",
              description: "change color",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "colorType",
                defaultValue: color_value.Grayscale,
              },
            },
          },
          "---",

          // Image Processing block End

          // -------------------------//

          //  Image Draw block Start

          {
            opcode: "drawRectangle",
            text: formatMessage({
              id: "microPython.ImageProcess.drawRectangle",
              default:
                "Image [clear] draw rectangle xywh ([x], [y], [w], [h]) color R [R] G [G] B [B] thickness [THICKNESS] fill [STATE]",
              description: "draw rectangle",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              w: {
                type: ArgumentType.STRING,
                defaultValue: "320",
              },
              h: {
                type: ArgumentType.STRING,
                defaultValue: "240",
              },
              R: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              G: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              B: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              THICKNESS: {
                type: ArgumentType.NUMBER,
                defaultValue: 1,
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
            },
          },
          {
            opcode: "drawRectangleVaribleType",
            text: formatMessage({
              id: "microPython.ImageProcess.drawRectangleVaribleType",
              default:
                "Image [clear] draw rectangle xywh ([var]) color R [R] G [G] B [B] thickness [THICKNESS] fill [STATE]",
              description: "draw rectangle",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              var: {
                type: ArgumentType.var,
                defaultValue: "",
              },
              R: {
                type: ArgumentType.NUMBER,
                defaultValue: "255",
              },
              G: {
                type: ArgumentType.NUMBER,
                defaultValue: "255",
              },
              B: {
                type: ArgumentType.NUMBER,
                defaultValue: "255",
              },
              THICKNESS: {
                type: ArgumentType.NUMBER,
                defaultValue: 1,
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
            },
          },
          {
            opcode: "drawline",
            text: formatMessage({
              id: "microPython.ImageProcess.drawline",
              default:
                "Image [Clear] draw line X0 [x0] Y0 [y0] X1 [x1] Y1 [y1] color R [R] G [G] B [B] thickness [THICKNESS]",
              description: "draw line",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x0: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.STRING,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.STRING,
                defaultValue: "240",
              },
              R: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              G: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              B: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              THICKNESS: {
                type: ArgumentType.STRING,
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "drawImage",
            text: formatMessage({
              id: "microPython.ImageProcess.drawImage",
              default:
                "Image [IMAGEFIRST] draw image [IMAGESECOND] x [x] y [y] x zoom [xZoom] y zoom [yZoom]",
              description: "draw image",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              xZoom: {
                type: ArgumentType.NUMBER,
                defaultValue: "1.0",
              },
              yZoom: {
                type: ArgumentType.NUMBER,
                defaultValue: "1.0",
              },
            },
          },
          {
            opcode: "loadImage",
            text: formatMessage({
              id: "microPython.ImageProcess.loadImage",
              default: "Image load font, size: [STATE] path: [path]",
              description: "load image",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "dimensions",
                defaultValue: dimensions_values.x16, // Set default to 16 x 16
              },
              path: {
                type: ArgumentType.STRING,
                defaultValue: "/sd/font_uincode_16_16_tblr.bix",
              },
            },
          },
          {
            opcode: "ImageFreeFont",
            text: formatMessage({
              id: "microPython.ImageProcess.ImageFreeFont",
              default: "Image free font",
              description: "Image Free Font",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "drawCharacter",
            text: formatMessage({
              id: "microPython.ImageProcess.drawCharacter",
              default:
                "Image [Clear] draw character x [x] y [y] content [content] color R [R] G [G] B [B] font size [fontSize] x_spacing [x_spacing] y_spacing [y_spacing] mono_space [STATE]",
              description: "draw character",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              content: {
                type: ArgumentType.STRING,
                defaultValue: "Hello",
              },

              R: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              G: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              B: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              fontSize: {
                type: ArgumentType.STRING,
                defaultValue: "1",
              },
              x_spacing: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y_spacing: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
            },
          },
          {
            opcode: "drawArrow",
            text: formatMessage({
              id: "microPython.ImageProcess.drawArrow",
              default:
                "Image [Clear] draw arrow x0 [x0] y0 [y0] x1 [x1] y1 [y1] color R [R] G [G] B [B] thickness [THICKNESS]",
              description: "draw arrow",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x0: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.STRING,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.STRING,
                defaultValue: "240",
              },
              R: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              G: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              B: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              THICKNESS: {
                type: ArgumentType.STRING,
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "drawCross",
            text: formatMessage({
              id: "microPython.ImageProcess.drawCross",
              default:
                "Image [Clear] draw cross x [x] y [y] color R [R] G [G] B [B] extend [extend] thickness [THICKNESS]",
              description: "draw cross",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              R: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              G: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              B: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              extend: {
                type: ArgumentType.STRING,
                defaultValue: "5",
              },
              THICKNESS: {
                type: ArgumentType.STRING,
                defaultValue: "1",
              },
            },
          },
          {
            opcode: "drawCircle",
            text: formatMessage({
              id: "microPython.ImageProcess.drawCircle",
              default:
                "Image [Clear] draw circle x [x] y [y] radius [radius] color R [R] G [G] B [B] thickness [THICKNESS] fill [STATE]",
              description: "draw circle",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              x: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              radius: {
                type: ArgumentType.STRING,
                defaultValue: "7",
              },
              R: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              G: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              B: {
                type: ArgumentType.STRING,
                defaultValue: "255",
              },
              THICKNESS: {
                type: ArgumentType.STRING,
                defaultValue: "1",
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
            },
          },
          // Image filtering start
          {
            opcode: "filterDiffrence",
            text: formatMessage({
              id: "microPython.ImageProcess.filerDiffrence",
              default:
                "Image [Clear] cartoon filtering original diffrence [P1] adjacent diffrence [P2]",
              description: "filter Diffrence",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              P1: {
                type: ArgumentType.STRING,
                defaultValue: "0.05",
              },
              P2: {
                type: ArgumentType.STRING,
                defaultValue: "0.05",
              },
            },
          },
          {
            opcode: "getImageReverse",
            text: formatMessage({
              id: "microPython.ImageProcess.getImageReverse",
              default: "Image [Clear] reversed",
              description: "Image Reverse",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "getImageFlipPosition",
            text: formatMessage({
              id: "microPython.ImageProcess.getImageFlipPosition",
              default: "Image [Clear] projection verticl flip [STATE]",
              description: "Image flip Position",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
            },
          },
          {
            opcode: "correctionScalling",
            text: formatMessage({
              id: "microPython.ImageProcess.correctionScalling",
              default:
                "Image [Clear] correction scaling correction value [P1] scaling value [P2]",
              description: "correction Scalling",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              P1: {
                type: ArgumentType.STRING,
                defaultValue: "0.05",
              },
              P2: {
                type: ArgumentType.STRING,
                defaultValue: "0.05",
              },
            },
          },
          {
            opcode: "dilatedConvolution",
            text: formatMessage({
              id: "microPython.ImageProcess.dilatedConvolution",
              default:
                "Image [Clear] dilated convolution kernel [P1] threshold [P2]",
              description: "dilated Convolution",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              P1: {
                type: ArgumentType.STRING,
                defaultValue: "1.0",
              },
              P2: {
                type: ArgumentType.STRING,
                defaultValue: "1.0",
              },
            },
          },
          {
            opcode: "corruptedConvolution",
            text: formatMessage({
              id: "microPython.ImageProcess.corruptedConvolution",
              default:
                "Image [Clear] corrupted convolution kernel [P1] threshold [P2]",
              description: "corrupted Convolution",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              P1: {
                type: ArgumentType.STRING,
                defaultValue: "1.0",
              },
              P2: {
                type: ArgumentType.STRING,
                defaultValue: "1.0",
              },
            },
          },
          {
            opcode: "histogramEqualizationAdaptive",
            text: formatMessage({
              id: "microPython.ImageProcess.histogramEqualizationAdaptive",
              default:
                "Image [Clear] histogram equalization adaptive [STATE] contrast [contrast]",
              description: "histogram Equalization Adaptive",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              contrast: {
                type: ArgumentType.STRING,
                defaultValue: "3",
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
            },
          },
          {
            opcode: "fuzzyfilterConvolution",
            text: formatMessage({
              id: "microPython.ImageProcess.fuzzyfilterConvolution",
              default:
                "Image [Clear] fuzzy filter convolution kernel [kernel] adaptive [STATE] compensation [compensation]",
              description: "fuzzy filter Convolution",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              kernel: {
                type: ArgumentType.STRING,
                defaultValue: "1",
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
              compensation: {
                type: ArgumentType.STRING,
                defaultValue: "3",
              },
            },
          },
          {
            opcode: "lineRecognition",
            text: formatMessage({
              id: "microPython.ImageProcess.lineRecognition",
              default:
                "Image [Clear] line recognition ([x0] ,[y0] ,[x1] ,[y1]) threshold [threshold] merge angle [angle] merge slope [slope]",
              description: "line Recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x0: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.STRING,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.STRING,
                defaultValue: "240",
              },
              threshold: {
                type: ArgumentType.STRING,
                defaultValue: "1000",
              },
              angle: {
                type: ArgumentType.STRING,
                defaultValue: "25",
              },
              slope: {
                type: ArgumentType.STRING,
                defaultValue: "25",
              },
            },
          },
          {
            opcode: "segmentRecognition",
            text: formatMessage({
              id: "microPython.pins.segmentRecognition",
              default:
                "Image [Clear] segment Recognition ([x0] ,[y0] ,[x1] ,[y1]) spacing [spacing] merge angle [angle]",
              description: "segment Recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
              spacing: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              angle: {
                type: ArgumentType.NUMBER,
                defaultValue: "25",
              },
            },
          },
          {
            opcode: "rectangleRecognition",
            text: formatMessage({
              id: "microPython.ImageProcess.rectangleRecognition",
              default:
                "Image [Clear] reactangle Recognition ([x0] ,[y0] ,[x1] ,[y1]) threshold [threshold] ",
              description: "rectangle Recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
              threshold: {
                type: ArgumentType.NUMBER,
                defaultValue: "1000",
              },
            },
          },
          {
            opcode: "circleRecognition",
            text: formatMessage({
              id: "microPython.ImageProcess.circleRecognition",
              default:
                "Image [Clear] circle recognition x [x] y [y] width [width] height [height] threshold [threshold] minimum R [Rmin] maximum R [Rmax] step size R [stepsize] merge x value [xMerge] merge y value [yMerge] merge r value [rMerge]",
              description: "circle Recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              width: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              height: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
              threshold: {
                type: ArgumentType.NUMBER,
                defaultValue: "2000",
              },
              Rmin: {
                type: ArgumentType.NUMBER,
                defaultValue: "2000",
              },
              Rmax: {
                type: ArgumentType.NUMBER,
                defaultValue: "2",
              },
              stepsize: {
                type: ArgumentType.NUMBER,
                defaultValue: "100",
              },
              xMerge: {
                type: ArgumentType.NUMBER,
                defaultValue: "10",
              },
              yMerge: {
                type: ArgumentType.NUMBER,
                defaultValue: "100",
              },
              rMerge: {
                type: ArgumentType.NUMBER,
                defaultValue: "10",
              },
            },
          },
          // color recognition
          {
            opcode: "colorTracking",
            text: formatMessage({
              id: "microPython.ImageProcess.colorTracking",
              default:
                "Image [Clear] color tracking threshold lab ([a], [b], [c], [d], [e], [f]) xywh ([x], [y], [w], [h]) filtered region [fr] filtered pixel [fp] merged [merged] overlapped [STATE]",
              description: "circle Recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              a: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              b: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              c: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              d: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
              e: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              f: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              x: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              y: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
              w: {
                type: ArgumentType.NUMBER,
                defaultValue: "2000",
              },
              h: {
                type: ArgumentType.NUMBER,
                defaultValue: "2000",
              },
              fr: {
                type: ArgumentType.NUMBER,
                defaultValue: "10",
              },
              fp: {
                type: ArgumentType.NUMBER,
                defaultValue: "10",
              },
              merged: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              STATE: {
                type: ArgumentType.NUMBER,
                menu: "fills",
                defaultValue: fill_menu_values.open,
              },
            },
          },
          {
            opcode: "colorRecognition",
            text: formatMessage({
              id: "microPython.ImageProcess.colorRecognition",
              default:
                "Image [Clear] color Recognition xywh ([x] ,[y] ,[w] ,[h]) get histogram",
              description: "rectangle Recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              y: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              w: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              h: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
            },
          },
          {
            opcode: "traceParse",
            text: formatMessage({
              id: "microPython.ImageProcess.traceParse",
              default: "Trace parse object [Clear] get [STATE]",
              description: "trace parse",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "points",
                defaultValue: trace_parse_state_values.X, // Set default to x
              },
            },
          },
          {
            opcode: "colorResolution",
            text: formatMessage({
              id: "microPython.ImageProcess.codeResolution",
              default: "Color resolution object [Clear] CDF [P1] get [STATE]",
              description: "rectangle Recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              P1: {
                type: ArgumentType.NUMBER,
                defaultValue: 0.5, // Ensure this is a number, not a string
              },
              STATE: {
                type: ArgumentType.STRING,
                menu: "colorRecType", // Ensure this matches the menu name defined above
                defaultValue: color_resolution_state_values.Grayscale, // Set default to Grayscale
              },
            },
          },
          "---",
          {
            opcode: "barCodeRec",
            text: formatMessage({
              id: "microPython.ImageProcess.barCodeRec",
              default:
                "Image [clear] bar code recognition ([x0], [y0], [x1], [y1])",
              description: "barcode recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
            },
          },
          {
            opcode: "qrCodeRec",
            text: formatMessage({
              id: "microPython.ImageProcess.qrCodeRec",
              default:
                "Image [clear] QR code recognition ([x0], [y0], [x1], [y1])",
              description: "qrcode recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
            },
          },
          {
            opcode: "aprilTagRec",
            text: formatMessage({
              id: "microPython.ImageProcess.aprilTagRec",
              default:
                "Image [clear] AprilTag recognition ([x0], [y0], [x1], [y1])",
              description: "April tag recognition",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              x0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              y0: {
                type: ArgumentType.NUMBER,
                defaultValue: "0",
              },
              x1: {
                type: ArgumentType.NUMBER,
                defaultValue: "320",
              },
              y1: {
                type: ArgumentType.NUMBER,
                defaultValue: "240",
              },
            },
          },
          {
            opcode: "barcodeParse",
            text: formatMessage({
              id: "microPython.ImageProcess.barcodeParse",
              default: "Barcode parse [clear] get [STATE]",
              description: "Barcode parse",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "barcodePoint",
                defaultValue: "rect",
              },
            },
          },
          {
            opcode: "qrcodeParse",
            text: formatMessage({
              id: "microPython.ImageProcess.qrcodeParse",
              default: "QR code parse [clear] get [STATE]",
              description: "Qrcode parse",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "barcodePoint",
                defaultValue: "rect",
              },
            },
          },
          {
            opcode: "aprilTagParse",
            text: formatMessage({
              id: "microPython.ImageProcess.aprilTagParse",
              default: "Apriltag parse [clear] get [STATE]",
              description: "Barcode parse",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "barcodePoint",
                defaultValue: "rect",
              },
            },
          },
        ],
        menus: {
          //  Image Processing variables
          colorType: {
            acceptReporters: true,
            items: [
              {
                text: formatMessage({
                  id: "Grayscale Image",
                  default: "Grayscale Image",
                }),
                value: "Grayscale Image",
              },
              {
                text: formatMessage({ id: "Color map", default: "Color map" }),
                value: "Color map",
              },
              {
                text: formatMessage({
                  id: "Rainbow chart",
                  default: "Rainbow chart",
                }),
                value: "Rainbow chart",
              },
            ],
          },
          size: {
            items: this.SIZE_M,
          },
          colorType: {
            items: this.COLOR_MENU,
          },
          fills: {
            items: this.FILL_MENU,
          },
          dimensions: {
            items: this.Dimensions_Menu,
          },
          points: {
            items: this.Trace_Parse_State_Menu,
          },
          colorRecType: {
            items: this.Color_Resolution_State_Menu,
          },
          barcodePoint: {
            items: this.Barcode_Parse_State_Menu,
          },
        },
      },
      {
        id: "ai",
        name: formatMessage({
          id: "microPython.aiblock.ai",
          default: "AI",
          description: "AI Blocks",
        }),
        color1: "#77c9ad",
        color2: "#2b2b2b",
        color3: "#f4f4f4",

        blocks: [
          {
            opcode: "loadAiModel",
            text: formatMessage({
              id: "microPython.ai.loadAiModel",
              default: "Load model 0x [ADDRESS] from address",
              description: "Sound init",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ADDRESS: {
                type: ArgumentType.NUMBER,
                defaultValue: "300000",
              },
            },
          },
          {
            opcode: "loadModelFromPath",
            text: formatMessage({
              id: "microPython.ai.loadModelFromPath",
              default: "Load model [PATH] from path",
              description: "model address",
            }),
            blockType: BlockType.REPORTER, // Changed to REPORTER to return a value
            arguments: {
              PATH: {
                type: ArgumentType.STRING,
                defaultValue: "/sd/test.kmodel",
              },
            },
          },
          {
            opcode: "openImage",
            text: formatMessage({
              id: "microPython.ai.openImage",
              default: "Image open path [FILE_PATH]",
              description: "Open an image from the given path.",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              FILE_PATH: {
                type: ArgumentType.STRING,
                defaultValue: "test.jpg",
              },
            },
          },
          {
            opcode: "deinit",
            text: formatMessage({
              id: "microPython.ai.deinit",
              default: "[MODEL] deinit",
              description: "deinitialize model",
            }),
            blockType: BlockType.BOOLEAN,
            arguments: {
              MODEL: {
                type: ArgumentType.STRING,
                defaultValue: "Load model",
              },
            },
          },
          {
            opcode: "yoloInit",
            text: formatMessage({
              id: "microPython.ai.yoloInit",
              default:
                "Yolo2 initialize network model[PATH] probablity thresold [THRESHOLD] Box_IOU threshold [IOU] anchor points [APO] anchor parameters [ModelData]",
              description: "model address",
            }),
            blockType: BlockType.BOOLEAN,
            arguments: {
              THRESHOLD: {
                type: ArgumentType.NUMBER,
                defaultValue: 0.5,
              },
              IOU: {
                type: ArgumentType.NUMBER,
                defaultValue: 0.3,
              },
              APO: {
                type: ArgumentType.NUMBER,
                defaultValue: 5,
              },
            },
          },
          {
            opcode: "anchor",
            text: formatMessage({
              id: "microPython.ai.anchor",
              default: "anchor parameters ([ModelData])",
              description: "anchor",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ModelData: {
                type: ArgumentType.STRING,
                defaultValue:
                  "1.889, 2.5245, 2.9465, 3.94056, 3.99987, 5.3658, 5.155437, 6.92275, 6.718375, 9.01025",
              },
            },
          },
          {
            opcode: "yoloRunning",
            text: formatMessage({
              id: "microPython.ai.yoloRunning",
              default: "Yolo2 running network model [PATH] image [IMAGE]",
              description: "model address",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              PATH: {
                type: ArgumentType.STRING,
                defaultValue: "path",
              },
              IMAGE: {
                type: ArgumentType.STRING,
                defaultValue: "Image",
              },
            },
          },
          {
            opcode: "forwardOP",
            text: formatMessage({
              id: "microPython.ai.forwardOP",
              default: "Yolo2 forward network model [MODEL] image [IMAGE]",
              description: "model address",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
          },
          {
            opcode: "resolveObj",
            text: formatMessage({
              id: "microPython.ai.resolveObj",
              default: "Yolo2 model resolve object [MODEL] to get [STATE]",
              description: "model address",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "AI_obj_type",
                defaultValue: AI_Yolo2_values.x,
              },
            },
          },
          {
            opcode: "objDet20Init",
            text: formatMessage({
              id: "microPython.ai.objDet20Init",
              default:
                "20 object detection init model address [MODEL_ADDRESS] font address [FONT_ADDRESS]",
              description: "model address",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              MODEL_ADDRESS: {
                type: ArgumentType.STRING,
                defaultValue: " ",
              },
              FONT_ADDRESS: {
                type: ArgumentType.STRING,
                defaultValue: " ",
              },
            },
          },
          {
            opcode: "objDet20Target",
            text: formatMessage({
              id: "microPython.ai.objDet20Target",
              default:
                "20 object detection target [INIT_MODEL] detect image [IMAGE]",
              description: "model address",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
          },
        ],
        menus: {
          AI_obj_type: {
            items: this.AI_Yolo2_MENU,
          },
        },
      },
      {
        id: "Control",
        name: formatMessage({
          id: "microPython.category.Control",
          default: "Control",
          description: "Control flow blocks",
        }),
        color1: "#FFAB19",
        color2: "#CF8B17",
        color3: "#CF8B17",

        blocks: [
          {
            opcode: "forLoop",
            text: formatMessage({
              id: "microPython.control.forLoop",
              default: "for [VARIABLE] in [ITERABLE]",
              description: "for loop iteration",
            }),
            blockType: BlockType.LOOP,
            arguments: {
              VARIABLE: {
                type: ArgumentType.STRING,
                defaultValue: "obj",
              },
              ITERABLE: {
                type: ArgumentType.STRING,
                defaultValue: "detections",
              },
            },
          },
          {
            opcode: "rangeFunction",
            text: formatMessage({
              id: "microPython.control.rangeFunction",
              default: "range from [START] to [END] step [STEP]",
              description: "range function",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              START: {
                type: ArgumentType.NUMBER,
                defaultValue: 0,
              },
              END: {
                type: ArgumentType.NUMBER,
                defaultValue: 10,
              },
              STEP: {
                type: ArgumentType.NUMBER,
                defaultValue: 1,
              },
            },
          },
        ],
        menus: {},
      },
      {
        id: "SpeechRecognition",
        name: formatMessage({
          id: "microPython.aiblock.SpeechRecognition",
          default: "Speech Recognition",
          description: "AI Blocks",
        }),
        color1: "#77c9ad",
        color2: "#2b2b2b",
        color3: "#f4f4f4",

        blocks: [
          {
            opcode: "asrInit",
            text: formatMessage({
              id: "microPython.SpeechRecognition.asrInit",
              default: "asr init 0x [ADDRESS]",
              description: "asr Init",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ADDRESS: {
                type: ArgumentType.NUMBER,
                defaultValue: "500000",
              },
            },
          },
          {
            opcode: "asrConfig",
            text: formatMessage({
              id: "microPython.SpeechRecognition.asrConfig",
              default: "asr [ADDRESS] config [VALUE]",
              description: "asr config",
            }),
            blockType: BlockType.COMMAND,
            arguments: {},
          },
          {
            opcode: "asrRecognize",
            text: formatMessage({
              id: "microPython.SpeechRecognition.asrRecognize",
              default: "asr [ADDRESS] recognize",
              description: "asr recongnize",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
          },
          {
            opcode: "speechSelfLearning",
            text: formatMessage({
              id: "microPython.SpeechRecognition.speechSelfLearning",
              default: "creating self learning speech recongnition objects",
              description: "asr recongnize",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
          },
          {
            opcode: "loadModelCorpus",
            text: formatMessage({
              id: "microPython.SpeechRecognition.loadModelCorpus",
              default:
                "self learning speech recognition object [OBJECT] load model corpus [CORPUS] path [PATH]",
              description: "asr recongnize",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PATH: {
                type: ArgumentType.STRING,
                default: "/sd/isolated_word.asr",
              },
            },
          },
          {
            opcode: "TrainModelCorpus",
            text: formatMessage({
              id: "microPython.SpeechRecognition.TrainloadModelCorpus",
              default:
                "self learning speech recognition object [OBJECT] train model corpus [CORPUS] save path [PATH]",
              description: "asr recongnize",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PATH: {
                type: ArgumentType.STRING,
                default: "/sd/isolated_word.asr",
              },
            },
          },
          {
            opcode: "featureLearningObj",
            text: formatMessage({
              id: "microPython.SpeechRecognition.featureLearningObj",
              default:
                "Self learning speech recognition object [OBJECT] get result",
              description: "asr recongnize",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
          },
        ],
        menus: {},
      },
      {
        id: "Dictionary",
        name: formatMessage({
          id: "microPython.category.Dictionary",
          default: "Dictionary",
          description: "Python Dictionary operations",
        }),
        color1: "#FF6680",
        color2: "#FF3355",
        color3: "#FF3355",

        blocks: [
          {
            opcode: "createEmptyDict",
            text: formatMessage({
              id: "microPython.dictionary.createEmptyDict",
              default: "create empty dictionary",
              description: "create empty dictionary",
            }),
            blockType: BlockType.REPORTER,
            arguments: {},
          },
          {
            opcode: "createDict",
            text: formatMessage({
              id: "microPython.dictionary.createDict",
              default: "create dict with keys [KEYS] values [VALUES]",
              description: "create dictionary with keys and values",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              KEYS: {
                type: ArgumentType.STRING,
                defaultValue: "key1,key2",
              },
              VALUES: {
                type: ArgumentType.STRING,
                defaultValue: "value1,value2",
              },
            },
          },
          {
            opcode: "getDictValue",
            text: formatMessage({
              id: "microPython.dictionary.getDictValue",
              default: "get [DICT] [KEY]",
              description: "get value from dictionary",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DICT: {
                type: ArgumentType.STRING,
                defaultValue: "my_dict",
              },
              KEY: {
                type: ArgumentType.STRING,
                defaultValue: "key",
              },
            },
          },
          {
            opcode: "setDictValue",
            text: formatMessage({
              id: "microPython.dictionary.setDictValue",
              default: "set [DICT] [KEY] to [VALUE]",
              description: "set key-value pair in dictionary",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              DICT: {
                type: ArgumentType.STRING,
                defaultValue: "my_dict",
              },
              KEY: {
                type: ArgumentType.STRING,
                defaultValue: "key",
              },
              VALUE: {
                type: ArgumentType.STRING,
                defaultValue: "value",
              },
            },
          },

          {
            opcode: "getDictKeys",
            text: formatMessage({
              id: "microPython.dictionary.getDictKeys",
              default: "get [DICT] keys",
              description: "get all keys from dictionary",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DICT: {
                type: ArgumentType.STRING,
                defaultValue: "my_dict",
              },
            },
          },
          {
            opcode: "getDictValues",
            text: formatMessage({
              id: "microPython.dictionary.getDictValues",
              default: "get [DICT] values",
              description: "get all values from dictionary",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DICT: {
                type: ArgumentType.STRING,
                defaultValue: "my_dict",
              },
            },
          },
          {
            opcode: "getDictItems",
            text: formatMessage({
              id: "microPython.dictionary.getDictItems",
              default: "get [DICT] items",
              description: "get all items from dictionary",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DICT: {
                type: ArgumentType.STRING,
                defaultValue: "my_dict",
              },
            },
          },
          {
            opcode: "getDictLength",
            text: formatMessage({
              id: "microPython.dictionary.getDictLength",
              default: "length of [DICT]",
              description: "get dictionary length",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              DICT: {
                type: ArgumentType.STRING,
                defaultValue: "my_dict",
              },
            },
          },

          {
            opcode: "updateDict",
            text: formatMessage({
              id: "microPython.dictionary.updateDict",
              default: "update [DICT1] with [DICT2]",
              description: "update dictionary with another dictionary",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              DICT1: {
                type: ArgumentType.STRING,
                defaultValue: "dict1",
              },
              DICT2: {
                type: ArgumentType.STRING,
                defaultValue: "dict2",
              },
            },
          },
        ],
        menus: {},
      },
      {
        id: "BuiltInFunctions",
        name: formatMessage({
          id: "microPython.category.BuiltInFunctions",
          default: "Built-in Functions",
          description: "Python built-in functions",
        }),
        color1: "#59C059",
        color2: "#46A346",
        color3: "#46A346",

        blocks: [
          {
            opcode: "lenFunction",
            text: formatMessage({
              id: "microPython.builtIn.lenFunction",
              default: "len [OBJECT]",
              description: "length of object",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              OBJECT: {
                type: ArgumentType.STRING,
                defaultValue: "my_list",
              },
            },
          },

          {
            opcode: "tupleFunction",
            text: formatMessage({
              id: "microPython.builtIn.tupleFunction",
              default: "tuple [ITERABLE]",
              description: "convert to tuple",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ITERABLE: {
                type: ArgumentType.STRING,
                defaultValue: "[1,2,3]",
              },
            },
          },
          {
            opcode: "setFunction",
            text: formatMessage({
              id: "microPython.builtIn.setFunction",
              default: "set [ITERABLE]",
              description: "convert to set",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ITERABLE: {
                type: ArgumentType.STRING,
                defaultValue: "[1,2,3]",
              },
            },
          },
          "---",
          {
            opcode: "minFunction",
            text: formatMessage({
              id: "microPython.builtIn.minFunction",
              default: "min [VALUES]",
              description: "minimum value",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              VALUES: {
                type: ArgumentType.STRING,
                defaultValue: "1,2,3",
              },
            },
          },
          {
            opcode: "maxFunction",
            text: formatMessage({
              id: "microPython.builtIn.maxFunction",
              default: "max [VALUES]",
              description: "maximum value",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              VALUES: {
                type: ArgumentType.STRING,
                defaultValue: "1,2,3",
              },
            },
          },
          {
            opcode: "sumFunction",
            text: formatMessage({
              id: "microPython.builtIn.sumFunction",
              default: "sum [ITERABLE]",
              description: "sum of values",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ITERABLE: {
                type: ArgumentType.STRING,
                defaultValue: "[1,2,3]",
              },
            },
          },
          {
            opcode: "absFunction",
            text: formatMessage({
              id: "microPython.builtIn.absFunction",
              default: "abs [NUMBER]",
              description: "absolute value",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              NUMBER: {
                type: ArgumentType.NUMBER,
                defaultValue: -5,
              },
            },
          },
          {
            opcode: "roundFunction",
            text: formatMessage({
              id: "microPython.builtIn.roundFunction",
              default: "round [NUMBER] to [DIGITS] digits",
              description: "round number",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              NUMBER: {
                type: ArgumentType.NUMBER,
                defaultValue: 3.14159,
              },
              DIGITS: {
                type: ArgumentType.NUMBER,
                defaultValue: 2,
              },
            },
          },
          "---",
          {
            opcode: "sortedFunction",
            text: formatMessage({
              id: "microPython.builtIn.sortedFunction",
              default: "sorted [ITERABLE] reverse [REVERSE]",
              description: "sorted list",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ITERABLE: {
                type: ArgumentType.STRING,
                defaultValue: "[3,1,2]",
              },
              REVERSE: {
                type: ArgumentType.STRING,
                menu: "boolMenu",
                defaultValue: "False",
              },
            },
          },

          {
            opcode: "enumerateFunction",
            text: formatMessage({
              id: "microPython.builtIn.enumerateFunction",
              default: "enumerate [ITERABLE] start [START]",
              description: "enumerate with index",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              ITERABLE: {
                type: ArgumentType.STRING,
                defaultValue: "['a','b','c']",
              },
              START: {
                type: ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
        ],
        menus: {
          boolMenu: {
            acceptReporters: true,
            items: ["True", "False"],
          },
        },
      },
    ];
  }
}

module.exports = OpenBlockESP32Device;
